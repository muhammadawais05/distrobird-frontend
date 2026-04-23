import PropTypes from "prop-types";
import { Form } from "react-final-form";
import { useRef, useState, useCallback } from "react";

import OtpInput from "./otpInput";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import { parse422Errors, stripValueObject, dispatchOtherReplay } from "../../../lib/object";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";

const Confirm = ({
  params,
  online,
  action,
  onClose,
  onConfirm,
  tfaEnabled,
  setFormType,
  setThirdStep,
  verifyAction,
  showUseDifferentNumber
}) => {
  const finalForm = useRef();
  const [error, setError] = useState(null); // todo check this out

  const confirmCode = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(confirmCode, values);
      return action(values)
        .then((response) => {
          if (response.error_text) {
            setError({ detail: response.error_text });
            return;
          }
          onConfirm(response);
        })
        .catch((err) => {
          return parse422Errors(err, setError); // Todo: Ensure to display errors coming from backend .. do we need parse 422 errors here?
        });
    },
    [action, onConfirm, online]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      const data = { otp_code: "", phone_number: params.phone_number };
      Array(5)
        .fill()
        .forEach((_, index) => {
          data.otp_code += values[`code_${index + 1}`];
        });

      if (params.verification_method) data.verification_method = params.verification_method;

      if (params.assignable) {
        const [assignableType, assignableId] = stripValueObject(params.assignables).value.split("-");
        data.assignable_type = assignableType;
        data.assignable_id = assignableId;
      }
      if (setThirdStep) setThirdStep(true);
      return confirmCode(data);
    },
    [confirmCode, online, params]
  );

  const validate = useCallback((values) => {
    const errors = {};

    if (!values.code_2) errors.code_2 = " ";

    if (!values.code_1) errors.code_1 = " ";

    if (!values.code_3) errors.code_3 = " ";

    if (!values.code_4) errors.code_4 = " ";

    if (!values.code_5) errors.code_5 = " ";

    return errors;
  }, []);

  const resendCode = () => {
    setError();
    finalForm.current.resetFieldState("code_1");
    finalForm.current.resetFieldState("code_2");
    finalForm.current.resetFieldState("code_3");
    finalForm.current.resetFieldState("code_4");
    finalForm.current.resetFieldState("code_5");
    finalForm.current.reset();
    verifyAction(params);
  };

  return (
    <Form
      validate={validate}
      onSubmit={onSubmit}
      subscription={FORM_SUBSCRIPTION}
      render={({ form, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;
        return (
          <form onSubmit={handleSubmit}>
            <div className="relay-modal-body form-body input-group">
              {error && <p className="error-toast">{error.detail}</p>}
              <label className="input-label" htmlFor="payout-veri-code">
                <div className="label-text">Enter verification code</div>
              </label>
              <OtpInput form={form} numOfFields={5} />
              <p className="input-desc-text">
                <a onClick={resendCode} className="form-link addition">
                  Resend Code
                </a>
              </p>
            </div>
            <footer className="relay-modal-footer">
              {showUseDifferentNumber && (
                <button type="button" className="button left is-outlined" onClick={() => setFormType("verify")}>
                  Use a Different Phone Number
                </button>
              )}
              <button type="button" onClick={onClose} disabled={submitting} className="button is-outlined">
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || !online || hasValidationErrors}
                className={`button is-dark${submitting ? " is-loading-custom" : ""}`}
              >
                {tfaEnabled ? "Disable" : "Verify"}
              </button>
            </footer>
          </form>
        );
      }}
    />
  );
};

Confirm.defaultProps = {
  tfaEnabled: false,
  setThirdStep: null,
  showUseDifferentNumber: false
};

Confirm.propTypes = {
  tfaEnabled: PropTypes.bool,
  setThirdStep: PropTypes.func,
  online: PropTypes.bool.isRequired,
  action: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  showUseDifferentNumber: PropTypes.bool,
  setFormType: PropTypes.func.isRequired,
  verifyAction: PropTypes.func.isRequired,
  params: PropTypes.instanceOf(Object).isRequired
};

export default Confirm;
