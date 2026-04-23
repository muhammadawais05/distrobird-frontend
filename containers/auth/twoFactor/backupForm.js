import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useRef, useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

import PasswordShow from "../../common/passwordShow";
import { parse422Errors } from "../../../lib/object";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import { onSignIn } from "../../../lib/resourceUtil/auth";
import TextInput from "../../../components/inputs/textInput";
import confirmBackupCode from "../../../actions/auth/confirmBackupCode";
import onboarding2faImage from "../../../public/images/onboarding-2fa.png";
import onboarding2fa2Image from "../../../public/images/onboarding-2fa-2.png";

// TODO: needs skeleton

const BackupForm = ({
  online,
  params,
  setFormType,
  afterConfirm,
  confirmBackupCode,
  setOnboardingImage,
  setOnboardingImgClassname
}) => {
  const userResponse = useRef();

  const [error, setError] = useState(null);
  const [backupCode, setBackupCode] = useState();
  const [inputType, setInputType] = useState("password");
  const [messageCopied, setMessageCopied] = useState(false);

  const confirmCode = (values) => {
    if (!online) return undefined;

    setError();
    return confirmBackupCode({ ...values, ...params })
      .then((response) => {
        if (response.data.error_text) {
          setError({ detail: response.data.error_text });
        } else if (response.data.meta?.backup_code) {
          userResponse.current = response;
          setOnboardingImage(onboarding2fa2Image);
          setBackupCode(response.data.meta.backup_code);
        }
      })
      .catch(
        (errorResponse) => parse422Errors(errorResponse, setError) // Todo: Ensure to display errors coming from backend .. do we need parse 422 errors here?
      );
  };

  const onContinue = () => afterConfirm(onSignIn(userResponse.current));

  const onTwofactor = () => {
    setOnboardingImage(onboarding2faImage);
    setOnboardingImgClassname("onboarding-main-illustration twofa");
    setFormType("twofactor");
  };

  const onCopy = () => {
    setMessageCopied(true);
    setTimeout(() => setMessageCopied(false), 1500);
  };

  return (
    <>
      {backupCode ? (
        <>
          <div className="onboarding-content-wrapper">
            <div className="onboarding-content-form-card">
              <h3>Backup code updated!</h3>
              <p className="onboarding-content-form-sub">
                Here's your emergency backup code. When you can't access your SMS messages, you'll be required to
                provide your backup code instead. Take note of it and keep it safe
              </p>
              <form action>
                <div className="onboarding-input-group">
                  <p className="onboarding-code">{backupCode}</p>
                </div>
                <div className="onboarding-submit-container">
                  <CopyToClipboard text={backupCode} onCopy={onCopy}>
                    <button type="button" className="button is-dark">
                      {messageCopied ? "Code copied!" : "Copy backup code"}
                    </button>
                  </CopyToClipboard>
                </div>
              </form>
              <p className="onboarding-foot-text">
                <a onClick={onContinue}>Continue</a>
              </p>
            </div>
          </div>
        </>
      ) : (
        <div className="onboarding-content-wrapper">
          <div className="onboarding-content-form-card">
            <h3>Enter backup code</h3>
            <p className="onboarding-content-form-sub">
              Please refer to the code you were provided during 2FA setup, using this code will disable 2FA on your
              account.
            </p>
            <Form
              onSubmit={confirmCode}
              subscription={FORM_SUBSCRIPTION}
              render={({ handleSubmit, submitting, hasValidationErrors }) => (
                <form onSubmit={handleSubmit}>
                  {error && <p className="error-toast">{error.detail}</p>}
                  <div>
                    <div className="onboarding-input-group">
                      <label htmlFor="code">Backup code</label>

                      <div className="has-icon">
                        <Field
                          id="backup"
                          type={inputType}
                          name="backup_code"
                          component={TextInput}
                          className="onboarding-form-control"
                          placeholder="Backup code"
                          validate={(val) => (val?.trim() ? undefined : "Required")}
                        />
                      </div>
                    </div>
                    <div className="onboarding-submit-container">
                      <button
                        type="submit"
                        disabled={!online || submitting || hasValidationErrors}
                        className={`button is-dark${submitting ? " is-loading-custom" : ""}`}
                      >
                        Sign In
                      </button>
                    </div>
                  </div>
                </form>
              )}
            />
            <p className="onboarding-foot-text">
              <a onClick={onTwofactor}>Return to security code</a>
            </p>
          </div>
        </div>
      )}
    </>
  );
};

BackupForm.propTypes = {
  online: PropTypes.bool.isRequired,
  setFormType: PropTypes.func.isRequired,
  afterConfirm: PropTypes.func.isRequired,
  confirmBackupCode: PropTypes.func.isRequired,
  setOnboardingImage: PropTypes.func.isRequired,
  params: PropTypes.instanceOf(Object).isRequired,
  setOnboardingImgClassname: PropTypes.func.isRequired
};

export default connect(null, { confirmBackupCode })(BackupForm);
