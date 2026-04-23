import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useState } from "react";

import getPath from "../../../config/url";
import getModel from "../../../config/modelMap";
import { checkMemberCan } from "../../common/can/member";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import AssignablesSearch from "../../assignable/assignablesSearch";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import AsyncValidateTextInput from "../../../components/fields/asyncTextInput";
import createNumberGroup from "../../../actions/numberGroups/createNumberGroup";
import { ASSIGN_OR_UNASSIGN_NUMBERABLES } from "../../../config/ability/constants";
import updateOrganizationStat from "../../../actions/reports/organizationStats/updateOrganizationStat";
import { parse422Errors, isEnterKeyEvent, stripValueObject, dispatchOtherReplay } from "../../../lib/object";

const ASSIGN_ACTIONS = [ASSIGN_OR_UNASSIGN_NUMBERABLES];

const NumberGroupCreateModal = ({
  auth,
  online,
  openToastr,
  onCloseModal,
  asyncValidate,
  createNumberGroup,
  infiniteLoaderRef,
  updateOrganizationStat,
  createWithAssociations,
  updateNumberGroupsState
}) => {
  const [error, setError] = useState(null);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const canAssign = checkMemberCan({ auth, actions: ASSIGN_ACTIONS });

  const updateErrorState = (value) => setError(value);

  const onSubmit = (values) => {
    if (!online) return undefined;

    const data = stripValueObject(values);
    if (data.assignable) {
      const [assignableType, assignableId] = data.assignable.split("-", 2);
      data.assignable_id = assignableId;
      data.assignable_type = assignableType;
    }
    delete data.assignable;
    if (!createWithAssociations) data.type = "for_no_associations";

    dispatchOtherReplay(onSubmit, values);
    return createNumberGroup(data)
      .then((response) => {
        updateNumberGroupsState?.(response);
        updateOrganizationStat(Object.values(response.organization_stat)[0].attributes);
        infiniteLoaderRef?.scrollToIndex(0);
        openToastr(
          generalNotification({
            resource: "number_groups",
            notificationText: "Number group created successfully"
          })
        );
        onCloseModal();
      })
      .catch((err) => parse422Errors(err, updateErrorState));
  };

  const onIsAsyncValidatingName = (validating) => {
    if (validating !== isAsyncValidatingName) setIsAsyncValidatingName(validating);
  };

  const getInitialValues = () => ({
    assignable: {
      label: auth.member.attributes.name,
      value: `${getModel("member")}-${auth.member.id}`
    }
  });

  const validateNumberGroupName = (e, onAsyncValidation) => {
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

      const url = getPath("validateNumberGroupName", {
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
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false
      });
    }
  };

  const validate = (values) => {
    const errors = {};

    if (!values.name) errors.name = "Enter a name";

    return errors;
  };

  const onEnter = (e) => isEnterKeyEvent(e) && onCloseModal();

  const initialValues = useRef(getInitialValues());

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialValues.current}
      render={({ handleSubmit, submitting, hasValidationErrors, form }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Create Number Group</div>
            <div tabIndex={0} role="button" onKeyUp={onEnter} onClick={onCloseModal} className="close-button" />
          </header>
          <div className="unlink-template-notification">
            <div className="unlink-msg-wrapper">
              <p>
                Use number groups to assign multiple phone numbers to a team, team member or campaign. You can also
                group numbers by area codes.
              </p>
            </div>
          </div>
          <div className="relay-modal-body form-body no-scroll">
            {error && <p className="error-toast">{error.detail}</p>}
            <div className="input-group">
              <label className="input-label" htmlFor="number-group-name">
                <div className="label-text">Number Group Name</div>
              </label>
              <AsyncValidateTextInput
                name="name"
                id="number-group-name"
                className="input-text"
                onBlur={validateNumberGroupName}
                setAsyncValidatingState={onIsAsyncValidatingName}
                onChange={(e) => form.change("name", e.target.value)}
                placeholder="Ex. NYC area codes, Sales, Support, etc"
              />
            </div>
            {canAssign && (
              <div className="input-group">
                <label className="input-label" htmlFor="number-group-team">
                  <div className="label-text">Assign number group to a team or member</div>
                </label>
                <Field
                  usePortal
                  clearable
                  searchable
                  auth={auth}
                  online={online}
                  name="assignable"
                  className="select-option"
                  component={AssignablesSearch}
                  placeholder="Enter a team or team member"
                />
              </div>
            )}
          </div>
          <footer className="relay-modal-footer">
            <button type="button" onClick={onCloseModal} className="button is-outlined">
              Cancel
            </button>
            <button
              type="submit"
              className="button is-link"
              disabled={!online || submitting || hasValidationErrors || isAsyncValidatingName}
            >
              Create Number Group
            </button>
          </footer>
        </form>
      )}
    />
  );
};

NumberGroupCreateModal.defaultProps = {
  createWithAssociations: false,
  updateNumberGroupsState: undefined
};

NumberGroupCreateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  createWithAssociations: PropTypes.bool,
  updateNumberGroupsState: PropTypes.func,
  onCloseModal: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  createNumberGroup: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  infiniteLoaderRef: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr, asyncValidate, createNumberGroup, updateOrganizationStat })(
  NumberGroupCreateModal
);
