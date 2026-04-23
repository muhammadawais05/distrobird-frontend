import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useState, useCallback } from "react";

import getPath from "../../config/url";
import { FORM_SUBSCRIPTION } from "../../config/form";
import { updateCallPurpose } from "../../actions/callPurposes";
import asyncValidate from "../../actions/utilities/asyncValidate";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { parse422Errors, dispatchOtherReplay } from "../../lib/object";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";

const CallPurposeEditModal = ({
  auth,
  online,
  openToastr,
  callPurpose,
  onCloseModal,
  asyncValidate,
  updateCallPurpose,
  handleEditCallPurpose
}) => {
  const [error, setError] = useState(null);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);
  const initialFormValues = useRef({ purpose: callPurpose.attributes.purpose });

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
        if (purpose.toLowerCase() === callPurpose.attributes.purpose.toLowerCase()) {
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
        const params = { purpose, id: callPurpose.id };
        const url = getPath("validateCallPurposeName", {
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
    },
    [online, asyncValidate, callPurpose.id, auth.organization.id, callPurpose.attributes.purpose]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      const data = {
        id: callPurpose.id,
        purpose: values.purpose
      };
      dispatchOtherReplay(onSubmit, values);
      return updateCallPurpose(data)
        .then((response) => {
          if (response) {
            handleEditCallPurpose(response);
            onCloseModal();
            openToastr(
              generalNotification({
                resource: "CallPurposeEditModal",
                notificationText: "Call purpose updated successfully."
              })
            );
          }
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [online, openToastr, onCloseModal, callPurpose.id, updateCallPurpose, handleEditCallPurpose]
  );

  const validate = useCallback((values) => {
    const errors = {};

    if (!values.purpose) {
      errors.purpose = "Purpose name is required.";
    }

    return errors;
  }, []);

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      keepDirtyOnReinitialize
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialFormValues.current}
      render={({ submitting, handleSubmit, form: { change }, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <section className="relay-modal-wrapper">
            <div className="call-forwarding-modal relay-modal">
              <header className="relay-modal-header">
                <div className="relay-modal-header-text">Edit Purpose</div>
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
                    placeholder=""
                    id="call-purpose-name"
                    className="input-text"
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
                  className={`button is-link ${submitting && "is-loading-custom modal-btns"}`}
                  disabled={!online || submitting || hasValidationErrors || isAsyncValidatingName}
                >
                  Save Purpose
                </button>
              </footer>
            </div>
          </section>
        </form>
      )}
    />
  );
};

CallPurposeEditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  updateCallPurpose: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleEditCallPurpose: PropTypes.func.isRequired,
  callPurpose: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  asyncValidate,
  updateCallPurpose
})(CallPurposeEditModal);
