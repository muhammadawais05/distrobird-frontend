import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useState } from "react";

import signIn from "../../../actions/auth/signIn";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import confirmOtp from "../../../actions/auth/confirmOtp";
import socialLogIn from "../../../actions/auth/socialLogIn";
import OtpInput from "../../common/numberVerification/otpInput";
import onboarding2fa2Image from "../../../public/images/onboarding-2fa-2.png";

// TODO: needs skeleton

const OtpForm = ({
  online,
  params,
  signIn,
  confirmOtp,
  setFormType,
  socialLogIn,
  afterConfirm,
  setOnboardingImage,
  setOnboardingImgClassname
}) => {
  const finalForm = useRef();
  const [error, setError] = useState(null);

  const onBackUpCode = () => {
    setFormType("backupCode");
    setOnboardingImage(onboarding2fa2Image);
    setOnboardingImgClassname("onboarding-main-illustration twofa-2");
  };

  const isSocialLogin = () => params.provider === "microsoft" || params.provider === "google";

  const confirmCode = (values) => {
    if (!online) return undefined;

    const data = { ...params, otp_code: "" };
    Array(5)
      .fill()
      .forEach((_item, index) => {
        data.otp_code += values[`code_${index + 1}`];
      });

    setError();
    return confirmOtp(data)
      .then((response) => {
        if (response.error_text) {
          setError({ detail: response.error_text });
          return;
        }
        afterConfirm(response);
      })
      .catch((errorResponse) => {
        if (errorResponse?.status === 401) setError({ detail: errorResponse.data.errors[0] });
      });
  };

  const validate = (values) => {
    const errors = {};

    if (!values.code_2) errors.code_2 = " ";

    if (!values.code_1) errors.code_1 = " ";

    if (!values.code_3) errors.code_3 = " ";

    if (!values.code_4) errors.code_4 = " ";

    if (!values.code_5) errors.code_5 = " ";

    return errors;
  };

  const onResendCode = () => {
    setError();
    finalForm.current.resetFieldState("code_1");
    finalForm.current.resetFieldState("code_2");
    finalForm.current.resetFieldState("code_3");
    finalForm.current.resetFieldState("code_4");
    finalForm.current.resetFieldState("code_5");
    finalForm.current.reset();
    (isSocialLogin() ? socialLogIn : signIn)(params).catch((err) => {
      if (err?.status === 401) setError({ detail: err.data.errors[0] });
    });
  };

  return (
    <div className="onboarding-content-wrapper">
      <div className="onboarding-content-form-card">
        <h3>Enter security code</h3>
        <p className="onboarding-content-form-sub">
          We've sent an SMS containing the code to your phone number{" "}
          <b>
            ***
            {/* TODO this line throws an error especially when cookie has expired.. there could be other reasons */}
            {/* TODO... why is this form even rendering on any page.. not when trying to sign in.. i guess sign in modal?? */}
            {params.tfa_phone_number.substring(params.tfa_phone_number.length - 4)}
          </b>
          . Didn't receive the code? <a onClick={onResendCode}>Resend</a>
        </p>
        <Form
          validate={validate}
          onSubmit={confirmCode}
          subscription={FORM_SUBSCRIPTION}
          render={({ handleSubmit, submitting, hasValidationErrors, form }) => {
            finalForm.current = form;
            return (
              <form onSubmit={handleSubmit}>
                {error && <p className="error-toast">{error.detail}</p>}
                <OtpInput isOnboarding form={form} numOfFields={5} />
                <div className="onboarding-submit-container">
                  <button
                    type="submit"
                    disabled={!online || submitting || hasValidationErrors}
                    className={`button is-dark${submitting ? " is-loading-custom" : ""}`}
                  >
                    Sign in
                  </button>
                </div>
              </form>
            );
          }}
        />
        <p className="onboarding-foot-text">
          Can't access your number right now? <a onClick={onBackUpCode}>Enter backup code</a>
        </p>
      </div>
    </div>
  );
};

OtpForm.propTypes = {
  online: PropTypes.bool.isRequired,
  signIn: PropTypes.func.isRequired,
  confirmOtp: PropTypes.func.isRequired,
  setFormType: PropTypes.func.isRequired,
  socialLogIn: PropTypes.func.isRequired,
  afterConfirm: PropTypes.func.isRequired,
  setOnboardingImage: PropTypes.func.isRequired,
  params: PropTypes.instanceOf(Object).isRequired,
  setOnboardingImgClassname: PropTypes.func.isRequired
};

export default connect(null, { confirmOtp, signIn, socialLogIn })(OtpForm);
