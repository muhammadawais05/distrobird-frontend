import Link from "next/link";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";
import { Form } from "react-final-form";

import getPath from "../../../config/url";
import signUp from "../../../actions/auth/signUp";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import useAppName from "../../../components/hooks/useAppName";
import { checkPassword } from "../../../lib/resourceUtil/auth";
import EmailField from "../../../components/fields/emailField";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import PasswordField from "../../../components/fields/passwordField";
import SocialLoginButtons from "../../../components/auth/socialLoginButtons";
import PasswordCheckSection from "../../../components/auth/passwordCheckSection";

const termsPath = getPath("termsPath").href;
const signInPath = getPath("signInPath").href;

const SignUpForm = ({
  signUp,
  online,
  afterSignUp,
  setFormType,
  setTfaParams,
  defaultValue,
  creatingUser,
  asyncValidate,
  validateSignInEmail
}) => {
  const appName = useAppName();

  const [error, setError] = useState(null);
  const [showPasswordCheck, setShowPasswordCheck] = useState(false);
  const [passwordValueCheck, setPasswordValueCheck] = useState({});
  const [isAsyncValidatingEmail, setIsAsyncValidatingEmail] = useState(false);

  const setIsAsyncValidatingEmailState = (validating) => {
    if (isAsyncValidatingEmail !== validating) {
      setIsAsyncValidatingEmail(validating);
    }
  };

  const onEmailBlur = (e, onAsyncValidation) => {
    const email = e.target.value.trim();

    // Please run async validations only if there is a text input
    if (email.length) {
      if (!online) {
        onAsyncValidation({ asyncValidating: true, asyncErrorMessage: "Can't validate email when offline" });
        return;
      }

      onAsyncValidation({ asyncValidating: true });

      asyncValidate(getPath("validateUserEmail").as, { email }).then((response) => {
        if (response.valid === false) {
          onAsyncValidation({ asyncValidating: true, asyncErrorMessage: "Email already exists." });
        } else if (response.success) {
          const asyncErrorMessage = response.response.reason?.length
            ? response.response.did_you_mean
              ? `Did you mean ${response.response.did_you_mean}`
              : "Email is invalid"
            : "";
          onAsyncValidation({ asyncErrorMessage, asyncValidating: !!asyncErrorMessage });
        } else {
          onAsyncValidation({ asyncValidating: true, asyncErrorMessage: "Sorry, we could not validate email." });
        }
      });
    } else {
      onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
    }
  };

  const checkPasswordValue = (value) => {
    setShowPasswordCheck(true);
    return setPasswordValueCheck(checkPassword(value));
  };

  const parseError = (data) => {
    if (data === null) return undefined;

    const errors = {};
    if (data.email) errors.email = data.email?.[0];
    if (data.password) errors.password = data.password?.[0];
    setError(data?.full_messages?.[0]);
    return errors;
  };

  const signUpUser = (values) => {
    if (!online) return undefined;

    const email = values.email.trim();
    if (validateSignInEmail && !validateSignInEmail(email)) return undefined;

    const data = {
      email,
      password: values.password,
      password_confirmation: values.password
    };

    return signUp(data)
      .then((response) => afterSignUp?.(response))
      .catch((err) => {
        if (err.status === 422) {
          return parseError(err?.data?.errors);
        }
        return Promise.resolve(undefined);
      });
  };

  return (
    <div className="onboarding-content-wrapper">
      <div className="onboarding-content-form-card">
        <h3>Create an account</h3>
        <p className="onboarding-content-form-sub">
          Already have an account?{" "}
          <Link passHref href={signInPath}>
            <a>Sign In</a>
          </Link>
        </p>
        <SocialLoginButtons
          afterSignIn={afterSignUp}
          setFormType={setFormType}
          setTfaParams={setTfaParams}
          validateSignInEmail={validateSignInEmail}
        />
        <div className="onboarding-form-divider">
          <span>or</span>
        </div>
        <Form
          onSubmit={signUpUser}
          subscription={FORM_SUBSCRIPTION}
          render={({ errors, submitting, handleSubmit, form: { change }, hasValidationErrors }) => (
            <form onSubmit={handleSubmit} className="input-form-tag">
              {error && <p className="error-toast">{error}</p>}
              <div className="onboarding-input-group">
                <label htmlFor="work-email">Work email</label>
                <EmailField
                  isOrgEmail
                  validateField
                  change={change}
                  onBlur={onEmailBlur}
                  error={errors.email}
                  placeholder="Work Email"
                  defaultValue={defaultValue}
                  asyncValidateField={!defaultValue}
                  className="onboarding-form-control"
                  disabled={validateSignInEmail !== undefined}
                  setIsAsyncValidatingState={setIsAsyncValidatingEmailState}
                />
              </div>
              <PasswordField
                name="password"
                validatePasswordField
                placeholder="Password"
                onChange={checkPasswordValue}
                passwordClassName="onboarding-input-group"
              />
              {showPasswordCheck && (
                <PasswordCheckSection passwordValueCheck={passwordValueCheck} wrapperClassName="onboarding-hint-line" />
              )}
              <div className="onboarding-submit-container">
                <button
                  type="submit"
                  className={`button is-dark${submitting ? " is-loading-custom" : ""}`}
                  disabled={!online || submitting || creatingUser || hasValidationErrors || isAsyncValidatingEmail}
                >
                  {creatingUser ? "Creating user..." : "Sign Up"}
                </button>
              </div>
            </form>
          )}
        />

        <p className="onboarding-foot-text">
          By signing up, I agree to{" "}
          <Link passHref href={termsPath}>
            <a>{`${appName}`} Terms</a>
          </Link>
        </p>
      </div>
    </div>
  );
};

SignUpForm.defaultProps = {
  defaultValue: "",
  creatingUser: false,
  afterSignUp: undefined,
  validateSignInEmail: undefined
};

SignUpForm.propTypes = {
  afterSignUp: PropTypes.func,
  creatingUser: PropTypes.bool,
  defaultValue: PropTypes.string,
  online: PropTypes.bool.isRequired,
  signUp: PropTypes.func.isRequired,
  validateSignInEmail: PropTypes.func,
  setFormType: PropTypes.func.isRequired,
  setTfaParams: PropTypes.func.isRequired
};

export const mapStateToProps = (state) => ({
  creatingUser: state.auth.creatingUser
});

export default connect(mapStateToProps, { signUp, asyncValidate })(SignUpForm);
