import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useCallback } from "react";

import getPath from "../../config/url";
import { FORM_SUBSCRIPTION } from "../../config/form";
import { createCallPurpose } from "../../actions/callPurposes";
import asyncValidate from "../../actions/utilities/asyncValidate";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";
import { parse422Errors, stripValueObject, dispatchOtherReplay } from "../../lib/object";

const CallPurposeCreateModal = ({
  auth,
  online,
  openToastr,
  onCloseModal,
  asyncValidate,
  createCallPurpose,
  handleCreateCallPurpose
}) => {
  const [error, setError] = useState(null);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const setIsAsyncValidatingNameState = useCallback(
    (validating) => {
      if (validating !== isAsyncValidatingName) {
        setIsAsyncValidatingName(validating);
      }
    },
    [isAsyncValidatingName]
  );

  const validateCallPurposeName = useCallback(
    (e, onAsyncValidation) => {
      const purpose = e.target.value.trim();

      if (purpose) {
        if (!online) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Can't validate name when offline"
          });
          return;
        }

        onAsyncValidation({
          asyncValidating: true
        });
        const params = { purpose };
        const url = getPath("validateCallPurposeName", {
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
    },
    [online, asyncValidate, auth.organization.id]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      const data = stripValueObject(values);
      dispatchOtherReplay(onSubmit, values);
      return createCallPurpose(data)
        .then((response) => {
          handleCreateCallPurpose(response);
          onCloseModal();
          openToastr(
            generalNotification({
              resource: "CallPurposeCreateModal",
              notificationText: "Call purpose created successfully."
            })
          );
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [online, openToastr, onCloseModal, createCallPurpose, handleCreateCallPurpose]
  );

  const validate = useCallback((values) => {
    const errors = {};

    if (!values.purpose) {
      errors.purpose = "Purpose is required.";
    }

    return errors;
  }, []);

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ submitting, handleSubmit, form: { change }, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <section className="relay-modal-wrapper">
            <div className="call-forwarding-modal relay-modal">
              <header className="relay-modal-header">
                <div className="relay-modal-header-text">Create Purpose</div>
                <div role="presentation" onClick={onCloseModal} className="close-button" />
              </header>
              <div className="relay-modal-body form-body">
                {error && <p className="error-toast">{error.detail}</p>}
                <div className="input-group">
                  <label className="input-label" htmlFor="call-purpose-name">
                    <div className="label-text">Name</div>
                  </label>
                  <AsyncValidateTextInput
                    type="text"
                    name="purpose"
                    id="call-purpose-name"
                    className="input-text"
                    placeholder="E.g Follow-Up Call"
                    onBlur={validateCallPurposeName}
                    onChange={(e) => change("purpose", e.target.value)}
                    setAsyncValidatingState={setIsAsyncValidatingNameState}
                  />
                </div>
              </div>
              <footer className="relay-modal-footer">
                <button type="button" onClick={onCloseModal} className="button is-outlined">
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`button is-link ${submitting && "is-loading-custom"}`}
                  disabled={!online || submitting || hasValidationErrors || isAsyncValidatingName}
                >
                  Add Purpose
                </button>
              </footer>
            </div>
          </section>
        </form>
      )}
    />
  );
};

CallPurposeCreateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  createCallPurpose: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCreateCallPurpose: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  asyncValidate,
  createCallPurpose
})(CallPurposeCreateModal);
