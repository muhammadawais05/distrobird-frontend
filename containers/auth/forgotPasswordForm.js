import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import EmailField from "../../components/fields/emailField";

const signInPath = getPath("signInPath").href;

const ForgotPasswordForm = ({ error, online, change, submitting, handleSubmit, hasValidationErrors }) => (
  <div className="onboarding-content-wrapper">
    <div className="onboarding-content-form-card">
      <h3 className="no-sub">Recover password</h3>

      <form onSubmit={handleSubmit} className="input-form-tag">
        {error && <p className="error-toast">{error}</p>}
        <div className="onboarding-input-group">
          <label htmlFor="work-email">Work email</label>
          <EmailField
            validateField
            id="work-email"
            change={change}
            placeholder="ex: jane@officome.com"
            className="onboarding-form-control"
          />
        </div>
        <div className="onboarding-submit-container">
          <button type="submit" className="button is-dark" disabled={!online || hasValidationErrors || submitting}>
            Send Reset Password Email
          </button>
        </div>
      </form>

      <p className="onboarding-foot-text">
        <Link passHref href={signInPath}>
          <a>Return to login</a>
        </Link>
      </p>
    </div>
  </div>
);

ForgotPasswordForm.defaultProps = {
  error: undefined
};

ForgotPasswordForm.propTypes = {
  error: PropTypes.string,
  change: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  submitting: PropTypes.bool.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  hasValidationErrors: PropTypes.bool.isRequired
};

export default ForgotPasswordForm;
