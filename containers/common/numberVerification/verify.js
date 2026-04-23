import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useState, useCallback, useRef } from "react";

import getPath from "../../../config/url";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import { phoneNumberIsInvalid } from "../../../lib/object";
import RadioInput from "../../../components/inputs/radioInput";
import AssignablesSearch from "../../assignable/assignablesSearch";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import AsyncValidatePhoneInput from "../../../components/fields/asyncPhoneInput";

const VERIFICATION_METHODS = [
  { label: "Via SMS", value: "via_sms" },
  { label: "Via phone call", value: "via_call" }
];

const Verify = ({
  auth,
  label,
  online,
  onClose,
  disabled,
  onSubmit,
  phoneNumber,
  asyncValidate,
  validateNumber,
  showAssignable,
  showVerificationMethod
}) => {
  const initialValues = useRef({
    phone_number: phoneNumber,
    verification_method: "via_sms"
  });
  //const [error, setError] = useState(null); // todo do we need this? check with Femi

  const [isAsyncValidatingPhoneNumber, setIsAsyncValidatingPhoneNumber] = useState(false);

  const setIsAsyncValidating = useCallback(
    (validating) => {
      if (isAsyncValidatingPhoneNumber !== validating) {
        setIsAsyncValidatingPhoneNumber(validating);
      }
    },
    [isAsyncValidatingPhoneNumber]
  );

  const onPhoneNumberBlur = useCallback(
    (onAsyncValidation, form) => {
      if (!validateNumber) return;

      const { phone_number } = form.getState().values;
      if (phone_number && phone_number.length) {
        if (!online) {
          onAsyncValidation({
            asyncValidating: true,
            asyncWarningMessage: "",
            asyncErrorMessage: "Can't validate number when offline"
          });
          return;
        }

        onAsyncValidation({ asyncValidating: true });

        asyncValidate(
          getPath("validateVerifiedNumber", {
            organization_id: auth.organization.id
          }).as,
          { phone_number }
        ).then(({ valid }) => {
          if (valid) {
            onAsyncValidation({ asyncValidating: false });
          } else {
            onAsyncValidation({
              asyncValidating: true,
              asyncErrorMessage: "Number already exist!"
            });
          }
        });
      } else {
        onAsyncValidation({
          asyncErrorMessage: "",
          asyncValidating: false,
          asyncWarningMessage: ""
        });
      }
    },
    [asyncValidate, auth.organization.id, online, validateNumber]
  );

  const validate = useCallback(
    (values) => {
      const errors = {};

      if (showVerificationMethod && !values.verification_method)
        errors.verification_method = "Verification method is required.";

      if (showAssignable && !values.assignables) errors.assignables = "Team/member is required.";

      return errors;
    },
    [showAssignable, showVerificationMethod]
  );

  return (
    <>
      {label && (
        <div className="unlink-template-notification">
          <div className="unlink-msg-wrapper">
            <p>{label}</p>
          </div>
        </div>
      )}
      <Form
        validate={validate}
        onSubmit={onSubmit}
        subscription={FORM_SUBSCRIPTION}
        initialValues={initialValues.current}
        render={({ form, errors, submitting, handleSubmit, hasValidationErrors }) => {
          return (
            <form onSubmit={handleSubmit}>
              <div className="relay-modal-body form-body no-scroll">
                {/* // todo dont see where this is used. check with Femi
                 */}
                {/* {error && <p className="error-toast">{error.detail}</p>}  */}
                <div className="input-group">
                  <label className="input-label" htmlFor="payout-number">
                    <div className="label-text">{!disabled && "Please enter a phone number"}</div>
                  </label>

                  <AsyncValidatePhoneInput
                    disabled={disabled}
                    name="phone_number"
                    formChange={form.change}
                    targetName="phone_number"
                    id="verified_phone_number"
                    error={errors.phone_number}
                    inputClassName="input-text"
                    // setOnAsyncValidation={setOnAsyncValidation}
                    onBlur={(onAsyncValidation) => {
                      onPhoneNumberBlur(onAsyncValidation, form);
                    }}
                    setAsyncValidatingState={setIsAsyncValidating}
                    validate={(num) => {
                      if (num) {
                        return phoneNumberIsInvalid("verified_phone_number") ? "Phone number is invalid" : undefined;
                      }
                      return "Phone number is required";
                    }}
                  />
                </div>
                {showAssignable && (
                  <div className="input-group">
                    <label className="input-label" htmlFor="select-assignable">
                      <div className="label-text">Please select team/member</div>
                    </label>
                    <Field
                      searchable
                      auth={auth}
                      online={online}
                      name="assignables"
                      className="select-option"
                      component={AssignablesSearch}
                      placeholder="Select member/team"
                    />
                  </div>
                )}
                {showVerificationMethod && (
                  <div className="input-group">
                    <label className="input-label" htmlFor="payout-number">
                      <div className="label-text">Select a verification method</div>
                    </label>
                    <div className="radio-button-group">
                      {VERIFICATION_METHODS.map((option) => (
                        <div key={option.value} className="radio-button-wrapper">
                          <Field
                            type="radio"
                            value={option.value}
                            label={option.label}
                            component={RadioInput}
                            className="radio-button"
                            name="verification_method"
                            labelClassName="radio-button-label"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <footer className="relay-modal-footer">
                <button type="button" onClick={onClose} disabled={submitting} className="button is-outlined">
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`button is-dark${submitting ? " is-loading-custom" : ""}`}
                  disabled={!online || submitting || hasValidationErrors || isAsyncValidatingPhoneNumber}
                >
                  Continue
                </button>
              </footer>
            </form>
          );
        }}
      />
    </>
  );
};

Verify.defaultProps = {
  disabled: false,
  label: undefined,
  showAssignable: false,
  validateNumber: false,
  phoneNumber: undefined,
  showVerificationMethod: false
};

Verify.propTypes = {
  label: PropTypes.string,
  disabled: PropTypes.bool,
  phoneNumber: PropTypes.string,
  validateNumber: PropTypes.bool,
  showAssignable: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  showVerificationMethod: PropTypes.bool,
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { asyncValidate })(Verify);
