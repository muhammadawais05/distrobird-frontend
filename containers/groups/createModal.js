import Router from "next/router";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useRef } from "react";

import getPath from "../../config/url";
import { createGroup } from "../../actions/groups";
import { FORM_SUBSCRIPTION } from "../../config/form";
import asyncValidate from "../../actions/utilities/asyncValidate";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";
import { dispatchOtherReplay, doNothing, parse422Errors } from "../../lib/object";

const GroupCreateModal = ({
  auth,
  online,
  filters,
  openToastr,
  resourceId,
  createGroup,
  resourceType,
  asyncValidate,
  getCheckedIds,
  afterCreateGroup,
  selectAllDbItems,
  closeGroupCreateModal
}) => {
  const finalForm = useRef();

  const [error, setError] = useState(null);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const setIsAsyncValidatingNameState = (validating) => {
    if (validating !== isAsyncValidatingName) {
      setIsAsyncValidatingName(validating);
    }
  };

  const validateGroupName = (e, onAsyncValidation) => {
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
      const url = getPath("validateGroupName", {
        organization_id: auth.organization.id
      }).as;
      asyncValidate(url, params).then((response) => {
        if (response.valid) {
          onAsyncValidation({
            asyncValidating: false
          });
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

    const data = { ...values };

    if (selectAllDbItems) {
      data.select_all = selectAllDbItems;
      // only send filters to backend if they have been set
      if (filters) data.filters = filters;
      if (resourceId.length && resourceType.length) {
        data.resource_id = resourceId;
        data.resource_type = resourceType;
      }
    } else {
      data.people_ids = getCheckedIds();
    }

    dispatchOtherReplay(onSubmit, values);

    return createGroup(data)
      .then((response) => {
        if (response) {
          const id = Object.keys(response.group)[0];
          afterCreateGroup(response);
          Router.push(
            getPath("showGroupPath", {
              id,
              organization_id: auth.organization.attributes.slug
            }).as
          ).then(
            openToastr(
              generalNotification({
                resource: "sequences",
                notificationText: "Group created successfully"
              })
            )
          );
        }
      })
      .catch((err) => parse422Errors(err, setError));
  };

  const validate = (values) => {
    const errors = {};

    if (!values.name) {
      errors.name = "Enter group name!";
    }

    return errors;
  };

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ handleSubmit, submitting, hasValidationErrors, form }) => {
        finalForm.current = form;
        return (
          <form onSubmit={handleSubmit}>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Create Group</div>
              <div className="close-button" onClick={closeGroupCreateModal}></div>
            </header>
            <div className="relay-modal-body form-body">
              {error?.detail && <p className="error-toast">{error.detail}</p>}
              <div className="input-group">
                <label className="input-label" htmlFor="group-name">
                  <div className="label-text">Name</div>
                </label>
                <AsyncValidateTextInput
                  name="name"
                  id="segment-name"
                  className="input-text"
                  onBlur={validateGroupName}
                  placeholder="E.g Follow-Up Call"
                  onChange={(e) => finalForm.current.change("name", e.target.value)}
                  setAsyncValidatingState={setIsAsyncValidatingNameState}
                />
              </div>
            </div>
            <footer className="relay-modal-footer">
              <button
                type="button"
                disabled={submitting}
                className="button is-outlined"
                onClick={closeGroupCreateModal}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`button is-link ${submitting ? " is-loading-custom" : ""}`}
                disabled={!online || submitting || hasValidationErrors || isAsyncValidatingName}
              >
                Create Group
              </button>
            </footer>
          </form>
        );
      }}
    />
  );
};

GroupCreateModal.defaultProps = {
  resourceId: "",
  resourceType: "",
  filters: undefined,
  selectAllDbItems: false,
  afterCreateGroup: doNothing
};

GroupCreateModal.propTypes = {
  resourceId: PropTypes.string,
  resourceType: PropTypes.string,
  afterCreateGroup: PropTypes.func,
  selectAllDbItems: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  filters: PropTypes.instanceOf(Object),
  createGroup: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  closeGroupCreateModal: PropTypes.func.isRequired
};

export default connect(null, { openToastr, createGroup, asyncValidate })(GroupCreateModal);
