import Router from "next/router";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useState, useRef, useCallback } from "react";

import getPath from "../../config/url";
import Image from "../../components/image";
import DistroModal from "../../components/modal";
import { FORM_WITH_VALUES } from "../../config/form";
import { checkMemberCan } from "../common/can/member";
import RadioInput from "../../components/inputs/radioInput";
import { CREATE_SEGMENTS } from "../../config/ability/constants";
import asyncValidate from "../../actions/utilities/asyncValidate";
import generalNotification from "../../lib/notifications/general";
import { createSegment, updateSegment } from "../../actions/segments";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { dispatchOtherReplay, parse422Errors } from "../../lib/object";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";
import icons8BuyUpgradeImage from "../../public/images/icons8-buy-upgrade.svg";
import FeatureUpgradeTrigger1 from "../../components/payment/featureUpgradeTrigger1";

const CREATE_ACTIONS = [CREATE_SEGMENTS];

const SegmentCreateModal = ({
  auth,
  group,
  online,
  filters,
  resource,
  openToastr,
  validFilters,
  resourceType,
  updateSegment,
  createSegment,
  asyncValidate
}) => {
  const initialValues = useRef(resourceType === "segment" ? { mode: "existing" } : {});
  const buttonText = resourceType === "segment" ? "Save Segment" : "Create Segment";

  const canCreateSegment = checkMemberCan({ auth, actions: CREATE_ACTIONS });
  const licensedToCreateSegment = checkMemberCan({ auth, actions: CREATE_ACTIONS, permissionType: "license" });

  const finalForm = useRef();

  const [open, setOpen] = useState(false);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);

  const [error, setError] = useState(null);

  const updateErrorState = (value) => setError(value);

  const setIsAsyncValidatingNameState = (validating) => {
    if (validating !== isAsyncValidatingName) {
      setIsAsyncValidatingName(validating);
    }
  };

  const validateSegmentName = (e, onAsyncValidation) => {
    const name = e.target.value.trim();
    if (name) {
      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate name when offline"
        });
        return;
      }

      onAsyncValidation({ asyncValidating: true });
      const params = { name };
      const url = getPath("validateSegmentName", {
        organization_id: auth.organization.id
      }).as;
      asyncValidate(url, params).then((response) => {
        if (response.valid) {
          onAsyncValidation({ asyncValidating: false });
        } else {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Name has been taken"
          });
        }
      });
    } else {
      onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
    }
  };

  const onSubmit = (values) => {
    if (!online) return undefined;
    const data = {};

    // only send filters to backend if they have been set  // TODO vryfiy that if i delete a filter, this still wont be set
    if (filters) data.filters = filters;

    if (values.mode === "existing") {
      data.id = resource.id;
      updateSegment(data).then(() => {
        onCloseModal();
      });
    } else {
      if (resource) {
        if (resourceType === "group") {
          data.group_id = resource.id;
        } else if (resourceType === "segment" && group) {
          data.group_id = group.id;
        }
      }

      data.name = values.name;
      dispatchOtherReplay(onSubmit, values);
      return createSegment(data)
        .then((response) => {
          const id = Object.keys(response.segment)[0];
          Router.push(
            getPath("showSegmentPath", {
              id,
              organization_id: auth.organization.attributes.slug
            }).as
          ).then(
            openToastr(
              generalNotification({
                resource: "segments",
                notificationText: "Segment created successfully"
              })
            )
          );
        })
        .catch((err) => parse422Errors(err, updateErrorState));
    }
  };

  const getCreateSegmentFields = () => {
    return (
      <>
        <label className="input-label" htmlFor="group-name">
          <div className="label-text">Name</div>
        </label>
        <AsyncValidateTextInput
          name="name"
          id="segment-name"
          className="input-text"
          onBlur={validateSegmentName}
          placeholder="E.g Follow-Up Call"
          setAsyncValidatingState={setIsAsyncValidatingNameState}
          onChange={(e) => finalForm.current.change("name", e.target.value)}
        />
      </>
    );
  };

  const getSaveSegmentFields = (values) => {
    const name = resource ? resource.attributes.name : "";

    return (
      <>
        <label className="input-label" htmlFor="saving-option">
          <div className="label-text">How would you like to save you changes?</div>
        </label>
        <div className="radio-button-group y-axis">
          <div className="radio-button-wrapper">
            <Field
              name="mode"
              type="radio"
              value="existing"
              component={RadioInput}
              className="radio-button"
              renderLabel={(onLabelClick) => (
                <label className="radio-button-label" onClick={onLabelClick}>
                  Save changes to existing <b>{name}</b> segment
                </label>
              )}
            />
          </div>
          <div className="radio-button-wrapper">
            <Field
              name="mode"
              value="new"
              type="radio"
              component={RadioInput}
              className="radio-button"
              label="Save as new segment"
              labelClassName="radio-button-label"
            />
          </div>
          {values.mode === "new" && (
            <div className="input-sub-group inline">
              <AsyncValidateTextInput
                name="name"
                id="segment-name"
                className="input-text"
                onBlur={validateSegmentName}
                placeholder="E.g Prospects from Canada"
                setAsyncValidatingState={setIsAsyncValidatingNameState}
                onChange={(e) => finalForm.current.change("name", e.target.value)}
              />
            </div>
          )}
        </div>
      </>
    );
  };

  const validate = (values) => {
    const errors = {};
    if (!values.name && values.mode !== "existing") {
      errors.name = "Segment name is required";
    }
    return errors;
  };

  const renderUpgradeTrigger = useCallback(
    () => (
      <div className="upgrade-container">
        <Image src={icons8BuyUpgradeImage} alt="" />
        <FeatureUpgradeTrigger1
          permissionValue
          featureKey="contact_segments"
          permissionKey="segments_allowed"
          title="Upgrade to create segments"
          productKey="campaigns_and_sequences"
        />
      </div>
    ),
    []
  );

  const onClick = () => (!validFilters || !licensedToCreateSegment ? undefined : onOpenModal());

  return (
    <>
      {canCreateSegment && (
        <a
          onClick={onClick}
          className={`add-filter ${validFilters ? "" : "disabled"}${
            licensedToCreateSegment ? "" : " upgrade-dropdown"
          }`}
        >
          + Create segment
          {!licensedToCreateSegment && renderUpgradeTrigger()}
        </a>
      )}

      <DistroModal open={open} closeModal={onCloseModal} modalClass="create-group-modal relay-modal">
        <Form
          onSubmit={onSubmit}
          validate={validate}
          subscription={FORM_WITH_VALUES}
          initialValues={initialValues.current}
          render={({ handleSubmit, submitting, hasValidationErrors, values, form }) => {
            finalForm.current = form;
            return (
              <form onSubmit={handleSubmit}>
                <header className="relay-modal-header">
                  <div className="relay-modal-header-text">{buttonText}</div>
                  <div className="close-button" onClick={onCloseModal} />
                </header>
                <div className="relay-modal-body form-body">
                  {error && <p className="error-toast">{error.detail}</p>}
                  <div className="input-group">
                    {resourceType === "segment" ? getSaveSegmentFields(values) : getCreateSegmentFields()}
                  </div>
                </div>
                <footer className="relay-modal-footer">
                  <button type="button" onClick={onCloseModal} className="button is-outlined">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="button is-link"
                    disabled={!online || hasValidationErrors || submitting || isAsyncValidatingName}
                  >
                    {buttonText}
                  </button>
                </footer>
              </form>
            );
          }}
        />
      </DistroModal>
    </>
  );
};

SegmentCreateModal.defaultProps = {
  group: {},
  filters: undefined,
  resource: undefined,
  resourceType: undefined
};

SegmentCreateModal.propTypes = {
  resourceType: PropTypes.string,
  online: PropTypes.bool.isRequired,
  group: PropTypes.instanceOf(Object),
  filters: PropTypes.instanceOf(Object),
  openToastr: PropTypes.func.isRequired,
  resource: PropTypes.instanceOf(Object),
  validFilters: PropTypes.bool.isRequired,
  createSegment: PropTypes.func.isRequired,
  updateSegment: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  createSegment,
  updateSegment,
  asyncValidate
})(SegmentCreateModal);
