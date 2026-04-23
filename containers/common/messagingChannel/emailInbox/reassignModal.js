import PropTypes from "prop-types";
import { useState, useCallback } from "react";
import { Field, Form } from "react-final-form";
import { connect, useDispatch } from "react-redux";

import { FORM_SUBSCRIPTION } from "../../../../config/form";
import updatePrompt from "../../../../actions/prompt/updatePrompt";
import assignablesSearch from "../../../assignable/assignablesSearch";
import reassignEmailInboxAssignable from "../../../../actions/emailInboxAssignables/reassignEmailInboxAssignable";

const ReassignModal = ({
  auth,
  online,
  updatePrompt,
  onCloseModal,
  assignableId,
  assignableType,
  mutateDataResource,
  emailInboxAssignableId
}) => {
  const dispatch = useDispatch();

  const [params] = useState({
    exclusions: { [`${assignableType}s`]: { ids: [assignableId] } }
  });

  const validate = useCallback((values) => {
    const errors = {};
    if (!values.assignable) errors.assignable = "Required";
    return errors;
  }, []);

  const closePrompt = useCallback(() => {
    updatePrompt({ open: false });
  }, [updatePrompt]);

  const onSubmit = useCallback(
    ({ assignable: { value } }) => {
      const [newAssignableType, newAssignableId] = value.split("-", 2);

      return dispatch(
        reassignEmailInboxAssignable(emailInboxAssignableId, {
          assignable_id: newAssignableId,
          assignable_type: newAssignableType
        })
      )
        .then(() => {
          mutateDataResource("email_inbox_assignable", emailInboxAssignableId);
          closePrompt();
        })
        .catch();
    },
    [dispatch, emailInboxAssignableId, mutateDataResource, closePrompt]
  );

  const handleReAssignEmailInboxesModal = useCallback(
    (value) => {
      updatePrompt({
        open: true,
        declineText: "Back",
        confirmText: "Continue",
        headerText: "Assign Number",
        callback: () => onSubmit(value),
        disableWith: online ? undefined : "Continue",
        message: "All the emails for this particular email inbox will also be reassigned."
      });
    },
    [onSubmit, online, updatePrompt]
  );

  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Reassign to team or member</div>
        <div className="close-button" onClick={onCloseModal} />
      </header>
      <Form
        validate={validate}
        subscription={FORM_SUBSCRIPTION}
        onSubmit={handleReAssignEmailInboxesModal}
        render={({ hasValidationErrors, submitting, handleSubmit }) => {
          return (
            <form onSubmit={handleSubmit}>
              <div className="relay-modal-body form-body no-scroll">
                <div className="input-group">
                  <label className="input-label" htmlFor="number-group-select">
                    <div className="label-text">Select team or member</div>
                  </label>
                  <Field
                    usePortal
                    clearable
                    searchable
                    auth={auth}
                    online={online}
                    params={params}
                    name="assignable"
                    component={assignablesSearch}
                    placeholder="Enter a team or team member"
                  />
                </div>
              </div>
              <footer className="relay-modal-footer">
                <button type="button" onClick={onCloseModal} className="button is-outlined">
                  Cancel
                </button>
                <button type="submit" className="button is-link" disabled={submitting || hasValidationErrors}>
                  Assign
                </button>
              </footer>
            </form>
          );
        }}
      />
    </>
  );
};

ReassignModal.propTypes = {
  online: PropTypes.bool.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  assignableId: PropTypes.string.isRequired,
  assignableType: PropTypes.string.isRequired,
  mutateDataResource: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  emailInboxAssignableId: PropTypes.string.isRequired
};

export default connect(null, { updatePrompt })(ReassignModal);
