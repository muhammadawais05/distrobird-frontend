import PropTypes from "prop-types";
import { Form } from "react-final-form";
import { useCallback } from "react";

import { FORM_SUBSCRIPTION } from "../../../../config/form";
import EmailField from "../../../../components/fields/emailField";

const Office365 = ({ online, onConnectEmail, closeModal }) => {
  const onSubmit = useCallback(
    ({ email }) => {
      onConnectEmail("office365", email);
      return new Promise(() => {}); // NOTE: this lets final form set submitting to true
    },
    [onConnectEmail]
  );

  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Add email</div>
        <div className="close-button" onClick={closeModal} />
      </header>
      <Form
        onSubmit={onSubmit}
        subscription={FORM_SUBSCRIPTION}
        render={({ form: { change }, handleSubmit, submitting }) => (
          <form onSubmit={handleSubmit}>
            <div className="relay-modal-body form-body">
              <div className="unlink-template-notification inline">
                <div className="unlink-msg-wrapper">
                  <p>Enter your email address to connect using Office-365</p>
                </div>
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="email">
                  <p className="label-text">Email</p>
                </label>
                <EmailField
                  validateField
                  change={change}
                  isOrgEmail={false}
                  className="input-text"
                  placeholder="Work email ex:you@company.com"
                />
              </div>
            </div>
            <footer className="relay-modal-footer">
              <button type="button" onClick={closeModal} className="button is-outlined" disabled={submitting}>
                Cancel
              </button>
              <button type="submit" className="button is-dark" disabled={!online || submitting}>
                Submit
              </button>
            </footer>
          </form>
        )}
      />
    </>
  );
};

Office365.propTypes = {
  online: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  onConnectEmail: PropTypes.func.isRequired
};

export default Office365;
