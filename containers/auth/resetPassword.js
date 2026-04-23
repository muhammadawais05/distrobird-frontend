import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";

import getPath from "../../config/url";
import { FORM_SUBSCRIPTION } from "../../config/form";
import resetPassword from "../../actions/auth/resetPassword";
import generalNotification from "../../lib/notifications/general";
import PasswordField from "../../components/fields/passwordField";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import OnboardingWrapper from "../../components/auth/onboardingWrapper";
import PasswordCheckSection from "../../components/auth/passwordCheckSection";
import signupIllustrationImage from "../../public/images/signup-illustration.png";
import { checkPassword, validateConfirmationPassword } from "../../lib/resourceUtil/auth";

const ResetPassword = ({ online, resetPassword, openToastr, logoUrl }) => {
  const router = useRouter();
  const [headers, setHeaders] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [invalidRequest, setInvalidRequest] = useState(false);
  const [passwordValueCheck, setPasswordValueCheck] = useState({});
  const [showPasswordCheck, setShowPasswordCheck] = useState(false);

  const checkPasswordValue = (event) => {
    setShowPasswordCheck(true);
    return setPasswordValueCheck(checkPassword(event));
  };

  useEffect(() => {
    if (!router.isReady) return;

    setIsLoading(false);
    let newHeaders = null;
    if (router.query.uid && router.query.expiry && router.query.client && router.query["access-token"]) {
      newHeaders = {
        uid: router.query.uid,
        "token-type": "Bearer",
        expiry: router.query.expiry,
        client: router.query.client,
        "access-token": router.query["access-token"]
      };
    }

    setInvalidRequest(newHeaders === null);
    setHeaders(newHeaders);
  }, [router.query, router.isReady]);

  const onResetPassword = (values) => {
    if (!online) return undefined;

    return resetPassword(values, headers)
      .then(() => {
        // TODO handle errors... 401 && 500 not needed
        openToastr(
          generalNotification({
            resource: "resetPassword",
            notificationText: "Please sign in to continue"
          })
        );
        router.push(`${getPath("signInPath").as}`);
      })
      .catch((error) => {
        return Promise.resolve(error);
      });
  };

  return (
    <OnboardingWrapper
      logoUrl={logoUrl}
      onboardingImgAlt=""
      onboardingImgClassname="onboarding-image"
      onboardingImage={signupIllustrationImage}
      formWrapperClassname="onboarding-form-wrapper form-body"
      renderWelcome={() => (
        <>
          <h1 className="onboarding-main-title">Password reset</h1>
          <p className="onboarding-main-sub-title">
            Your new password must be different from previously used passwords
          </p>
        </>
      )}
    >
      {!isLoading &&
        (invalidRequest ? (
          <div>Your reset password request has expired</div>
        ) : (
          <div className="onboarding-content-wrapper">
            <div className="onboarding-content-form-card">
              <h3 className="no-sub">Create new password</h3>
              <Form
                onSubmit={onResetPassword}
                subscription={FORM_SUBSCRIPTION}
                validate={validateConfirmationPassword}
                render={({ handleSubmit, submitting, hasValidationErrors }) => (
                  <form onSubmit={handleSubmit}>
                    <PasswordField
                      name="password"
                      placeholder="Password"
                      validatePasswordField
                      onChange={checkPasswordValue}
                      passwordClassName="onboarding-input-group"
                    />
                    <PasswordField
                      id="confirm-new-password"
                      name="password_confirmation"
                      placeholder="Confirm Password"
                      passwordClassName="onboarding-input-group"
                    />
                    {showPasswordCheck && (
                      <PasswordCheckSection
                        passwordValueCheck={passwordValueCheck}
                        wrapperClassName="onboarding-hint-line"
                      />
                    )}
                    <div className="onboarding-submit-container">
                      <button
                        type="submit"
                        className="button is-dark"
                        disabled={hasValidationErrors || submitting || !online}
                      >
                        Save New Password
                      </button>
                    </div>
                  </form>
                )}
              />
            </div>
          </div>
        ))}
    </OnboardingWrapper>
  );
};

ResetPassword.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired,
  openToastr: PropTypes.func.isRequired,
  resetPassword: PropTypes.func.isRequired
};

export default connect(null, { resetPassword, openToastr })(ResetPassword);
