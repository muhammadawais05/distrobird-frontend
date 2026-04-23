import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";
import { Form } from "react-final-form";

import { FORM_WITH_VALUES } from "../../config/form";
import ForgotPasswordForm from "./forgotPasswordForm";
import ForgotPasswordSuccess from "./forgotPasswordSuccess";
import forgotPassword from "../../actions/auth/forgotPassword";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import OnboardingWrapper from "../../components/auth/onboardingWrapper";
import onboardingPwdImage from "../../public/images/onboarding-pwd.png";
import emailConfirmationImage from "../../public/images/email-confirmation.png";

const errorMessage =
  "You either need to change your password from your provider, or you haven't registered with this email";

const ForgotPassword = ({ online, forgotPassword, openToastr, logoUrl }) => {
  const [error, setError] = useState(null);
  const [successful, setSuccessful] = useState(false);

  let onboardingImage;
  let onboardingHeader;
  let onboardinginfo;
  let onboardingImgClassname;

  if (successful) {
    onboardinginfo = "";
    onboardingHeader = "Password reset";
    onboardingImage = emailConfirmationImage;
    onboardingImgClassname = "onboarding-main-illustration vert-ct";
  } else {
    onboardingImage = onboardingPwdImage;
    onboardingHeader = "We've got you covered";
    onboardingImgClassname = "onboarding-main-illustration f-pwd";
    onboardinginfo = "Enter your email address and we'll send you a link to reset your password.";
  }

  // NOTE: We don't serialize responses for passwords controller... so they need to be handled separately from other responses
  const onForgotPassword = ({ email }) => {
    if (!online) return undefined;

    return forgotPassword({ email })
      .then(() => {
        setSuccessful(true);
        openToastr(
          generalNotification({
            resource: "resetPassword",
            notificationText: "Your password reset email has been sent"
          })
        );
      })
      .catch((err) => {
        // NOTE: 404 errors are returned by Devise Auth Token itself if email isn't found...
        if (err.status === 404) setError(errorMessage);
        return Promise.resolve(err);
      });
  };

  return (
    <OnboardingWrapper
      logoUrl={logoUrl}
      onboardingImgAlt=""
      onboardingImage={onboardingImage}
      onboardingImgClassname={onboardingImgClassname}
      renderWelcome={() => (
        <>
          <h1 className="onboarding-main-title">{onboardingHeader}</h1>
          {!successful && <p className="onboarding-main-sub-title">{onboardinginfo}</p>}
        </>
      )}
    >
      <Form
        onSubmit={onForgotPassword}
        subscription={FORM_WITH_VALUES}
        render={({ values, submitting, handleSubmit, form: { change }, hasValidationErrors }) => {
          return successful ? (
            <ForgotPasswordSuccess online={online} values={values} onForgotPassword={onForgotPassword} />
          ) : (
            <ForgotPasswordForm
              error={error}
              online={online}
              change={change}
              submitting={submitting}
              handleSubmit={handleSubmit}
              onForgotPassword={onForgotPassword}
              hasValidationErrors={hasValidationErrors}
            />
          );
        }}
      />
    </OnboardingWrapper>
  );
};

ForgotPassword.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired,
  openToastr: PropTypes.func.isRequired,
  forgotPassword: PropTypes.func.isRequired
};

export default connect(null, { forgotPassword, openToastr })(ForgotPassword);
