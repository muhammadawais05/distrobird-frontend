import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useState, useCallback } from "react";
import { Field, Form } from "react-final-form";

import getModel from "../../../../config/modelMap";
import { FORM_SUBSCRIPTION } from "../../../../config/form";
import EmailInboxAssignablesSearch from "../../../emailInboxAssignables/emailInboxAssignablesSearch";
import reassignEmailInboxAssignable from "../../../../actions/emailInboxAssignables/reassignEmailInboxAssignable";

const AssignModal = ({ auth, online, mutateData, onCloseModal, assignableId, assignableType }) => {
  const dispatch = useDispatch();

  const [params] = useState({
    assignable_id: assignableId,
    assignable_type: getModel(assignableType),
    type: "for_other_assignable_email_inboxes"
  });

  const validate = useCallback((values) => {
    const errors = {};
    if (!values.email_inbox_assignable) errors.email_inbox_assignable = "Required";
    return errors;
  }, []);

  const onSubmit = useCallback(
    ({ email_inbox_assignable: { value } }) => {
      dispatch(
        reassignEmailInboxAssignable(value, { assignable_id: assignableId, assignable_type: getModel(assignableType) })
      )
        .then((res) => {
          mutateData(res);
        })
        .catch();
    },
    [dispatch, mutateData, assignableId, assignableType]
  );

  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Assign inbox</div>
        <div className="close-button" onClick={onCloseModal} />
      </header>
      <Form
        onSubmit={onSubmit}
        validate={validate}
        subscription={FORM_SUBSCRIPTION}
        render={({ hasValidationErrors, submitting, handleSubmit }) => {
          return (
            <form onSubmit={handleSubmit}>
              <div className="relay-modal-body form-body no-scroll">
                <div className="input-group">
                  <label className="input-label" htmlFor="number-group-select">
                    <div className="label-text">Select inbox</div>
                  </label>
                  <Field
                    usePortal // todo
                    clearable
                    searchable
                    auth={auth}
                    online={online}
                    params={params}
                    placeholder="Select email"
                    name="email_inbox_assignable"
                    component={EmailInboxAssignablesSearch}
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

AssignModal.propTypes = {
  online: PropTypes.bool.isRequired,
  mutateData: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  assignableId: PropTypes.string.isRequired,
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default AssignModal;
