import Link from "next/link";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { Form } from "react-final-form";
import { useEffect, useState } from "react";

import getPath from "../../../config/url";
import signIn from "../../../actions/auth/signIn";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import EmailField from "../../../components/fields/emailField";
import PasswordField from "../../../components/fields/passwordField";
import onboarding2faImage from "../../../public/images/onboarding-2fa.svg";
import SocialLoginButtons from "../../../components/auth/socialLoginButtons";

const signUpPath = getPath("signUpPath").href;
const forgotPasswordPath = getPath("forgotPasswordPath").href;

const SignInForm = ({
  online,
  params,
  signIn,
  provider,
  onSignedIn,
  setFormType,
  defaultValue,
  setTfaParams,
  setOnboardingImage,
  validateSignInEmail,
  setOnboardingImgClassname
}) => {
  const router = useRouter();

  const [error, setError] = useState();

  useEffect(() => {
    // NOTE: Usually set from reset password page or any other page
    if (router.query.notification) alert(router.query.notification);
  }, [router.query.notification]);

  const signInUser = (values) => {
    setError();
    const email = values.email.trim();
    if ((validateSignInEmail && !validateSignInEmail(email)) || !online) return undefined;

    return signIn({ ...values, ...params })
      .then((response) => {
        if (response.tfa_required) {
          setTfaParams({
            ...params,
            ...values,
            tfa_phone_number: response.phone_number
          });
          setOnboardingImage(onboarding2faImage);
          setFormType("twofactor");
          setOnboardingImgClassname("onboarding-main-illustration twofa");
        } else onSignedIn(response);
      })
      .catch((err) => {
        if (err?.status === 401) setError({ detail: err.data.errors[0] });
        return Promise.resolve(undefined);
      });
  };

  return (
    <div>
      <div className="onboarding-content-form-card onboarding-modal-top">
        <h3>Sign In</h3>
        {provider === "all" && (
          <p className="onboarding-content-form-sub">
            Don't have an account?{" "}
            <Link passHref href={signUpPath}>
              Sign Up
            </Link>
          </p>
        )}
        {provider === "google" && <p className="onboarding-content-form-sub">Sign in with your google account</p>}
        {provider === "microsoft" && <p className="onboarding-content-form-sub">Sign in with your office account</p>}
        {provider !== "email" && (
          <SocialLoginButtons
            params={params}
            provider={provider}
            afterSignIn={onSignedIn}
            setFormType={setFormType}
            setTfaParams={setTfaParams}
            setOnboardingImage={setOnboardingImage}
            validateSignInEmail={validateSignInEmail}
            setOnboardingImgClassname={setOnboardingImgClassname}
          />
        )}
        {provider === "all" && (
          <div className="onboarding-form-divider">
            <span>or</span>
          </div>
        )}
        {(provider === "all" || provider === "email") && (
          <Form
            onSubmit={signInUser}
            subscription={FORM_SUBSCRIPTION}
            render={({ form, submitting, handleSubmit, hasValidationErrors }) => {
              return (
                <form onSubmit={handleSubmit} className="input-form-tag">
                  {error && <p className="error-toast">{error.detail}</p>}
                  <div className="onboarding-input-group">
                    <label htmlFor="work-email">Work email</label>
                    <EmailField
                      isOrgEmail
                      validateField
                      change={form.change}
                      defaultValue={defaultValue}
                      className="onboarding-form-control"
                      placeholder="ex: jim_halpert@theoffice.com"
                      disabled={validateSignInEmail !== undefined}
                    />
                  </div>
                  <PasswordField passwordClassName="onboarding-input-group" />
                  <div className="onboarding-submit-container">
                    <button
                      type="submit"
                      disabled={hasValidationErrors || submitting || !online}
                      className={`button is-dark${submitting ? " is-loading-custom" : ""}`}
                    >
                      Sign In
                    </button>
                  </div>
                </form>
              );
            }}
          />
        )}
      </div>
      {(provider === "all" || provider === "email") && (
        <p className="onboarding-foot-text">
          <Link passHref href={forgotPasswordPath}>
            <a>Forgot password?</a>
          </Link>
        </p>
      )}
    </div>
  );
};

SignInForm.defaultProps = {
  params: {},
  provider: "all",
  defaultValue: "",
  validateSignInEmail: undefined
};

SignInForm.propTypes = {
  provider: PropTypes.string,
  defaultValue: PropTypes.string,
  online: PropTypes.bool.isRequired,
  signIn: PropTypes.func.isRequired,
  validateSignInEmail: PropTypes.func,
  params: PropTypes.instanceOf(Object),
  onSignedIn: PropTypes.func.isRequired,
  setFormType: PropTypes.func.isRequired,
  setTfaParams: PropTypes.func.isRequired,
  setOnboardingImage: PropTypes.func.isRequired,
  setOnboardingImgClassname: PropTypes.func.isRequired
};

export default connect(null, { signIn })(SignInForm);
