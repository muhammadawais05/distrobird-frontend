import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useState } from "react";

import getPath from "../../../config/url";
import MemberCan from "../../common/can/member";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import AssignablesSearch from "../../assignable/assignablesSearch";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import AsyncValidateTextInput from "../../../components/fields/asyncTextInput";
import updateNumberGroup from "../../../actions/numberGroups/updateNumberGroup";
import { ASSIGN_OR_UNASSIGN_NUMBERABLES } from "../../../config/ability/constants";
import { parse422Errors, stripValueObject, getPolymorphicType, dispatchOtherReplay } from "../../../lib/object";

const ASSIGN_ACTIONS = [ASSIGN_OR_UNASSIGN_NUMBERABLES];

const NumberGroupEditModal = ({
  auth,
  online,
  onClose,
  numberGroup,
  asyncValidate,
  updateNumberGroup,
  updateNumberGroupsState,
  ...rest
}) => {
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const [error, setError] = useState(null);

  const updateErrorState = (value) => setError(value);

  const onSubmit = (values) => {
    if (!online) return undefined;

    const data = stripValueObject(values);
    data.id = numberGroup.id;
    data.assignable_id = null;
    data.assignable_type = null;
    if (data.assignable) {
      const result = data.assignable.split("-", 2);
      data.assignable_id = result[1];
      data.assignable_type = result[0];
    }
    delete data.assignable;

    dispatchOtherReplay(onSubmit, values);
    return updateNumberGroup(data)
      .then((response) => {
        updateNumberGroupsState(response);
        onClose();
      })
      .catch((err) => parse422Errors(err, updateErrorState));
  };

  const onIsAsyncValidatingName = (validating) => {
    if (validating !== isAsyncValidatingName) setIsAsyncValidatingName(validating);
  };

  const getInitialValues = () => {
    const {
      attributes: { assignable_type, assignable_id, name }
    } = numberGroup;

    const values = { name };

    if (assignable_type) {
      const assignableType = getPolymorphicType(assignable_type);
      const { [assignableType]: assignable } = rest;
      if (assignable[assignable_id]) {
        values.assignable = {
          value: `${assignable_type}-${assignable_id}`,
          label: assignable[assignable_id].attributes.name
        };
      }
    }
    return values;
  };

  const validateNumberGroupName = (e, onAsyncValidation) => {
    const name = e.target.value.trim();
    if (name) {
      if (name.toLowerCase() === numberGroup.attributes.name.toLowerCase()) {
        onAsyncValidation({ asyncValidating: false, asyncErrorMessage: "" });
        return;
      }

      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate name when offline"
        });
        return;
      }

      onAsyncValidation({ asyncValidating: true });

      const params = { name, id: numberGroup.id };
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
      onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
    }
  };

  const validate = (values) => {
    const errors = {};

    if (!values.name) errors.name = "Enter a name";

    return errors;
  };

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
            <div className="relay-modal-header-text">Edit Number Group</div>
            <div className="close-button" onClick={onClose}></div>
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
                onChange={(e) => form.change("name", e.target.value)}
                placeholder="Ex. NYC area codes, Sales, Support, etc"
                setAsyncValidatingState={onIsAsyncValidatingName}
              />
            </div>

            <MemberCan auth={auth} actions={ASSIGN_ACTIONS}>
              {(allowed) =>
                allowed && (
                  <div className="input-group">
                    <label className="input-label" htmlFor="number-group-team">
                      <div className="label-text">Assign these numbers to a team or team member</div>
                    </label>
                    <Field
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
                )
              }
            </MemberCan>
          </div>

          <footer className="relay-modal-footer">
            <button type="button" onClick={onClose} className="button is-outlined">
              Cancel
            </button>
            <button
              type="submit"
              className="button is-link"
              disabled={!online || hasValidationErrors || submitting || isAsyncValidatingName}
            >
              Update Number Group
            </button>
          </footer>
        </form>
      )}
    />
  );
};

NumberGroupEditModal.defaultProps = {
  teams: undefined,
  members: undefined
};

NumberGroupEditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  teams: PropTypes.instanceOf(Object),
  members: PropTypes.instanceOf(Object),
  asyncValidate: PropTypes.func.isRequired,
  updateNumberGroup: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateNumberGroupsState: PropTypes.func.isRequired,
  numberGroup: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updateNumberGroup, asyncValidate })(NumberGroupEditModal);
