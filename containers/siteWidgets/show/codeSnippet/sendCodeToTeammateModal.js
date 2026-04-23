import PropTypes from "prop-types";
import { v4 as uuidv4 } from "uuid";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useCallback, useState } from "react";

import getPath from "../../../../config/url";
import EmailSentNotification from "./emailSentNotification";
import { FORM_SUBSCRIPTION } from "../../../../config/form";
import EmailField from "../../../../components/fields/emailField";
import asyncValidate from "../../../../actions/utilities/asyncValidate";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import emailEmbedDetails from "../../../../actions/siteWidgets/emailEmbedDetails";

const SendCodeToTeammateModal = ({
  online,
  closeModal,
  openToastr,
  codeString,
  asyncValidate,
  siteWidgetId,
  emailEmbedDetails
}) => {
  const displayToast = useCallback(() => {
    const emailSentNotification = {
      site_widgets: [
        {
          id: uuidv4(),
          resource: "site_widgets",
          component: EmailSentNotification,
          wrapperClassName: "notification-card for-incoming-call"
        }
      ]
    };
    openToastr(emailSentNotification);
  }, [openToastr]);

  const sendToTeammate = useCallback(
    ({ email }) => {
      const params = { email, code_string: codeString, id: siteWidgetId };
      emailEmbedDetails(params).then(() => {
        displayToast();
        closeModal();
      });
    },
    [closeModal, codeString, displayToast, emailEmbedDetails, siteWidgetId]
  );

  const [validatingEmail, setValidatingEmail] = useState(true);

  const setIsAsyncValidatingEmail = useCallback(
    (validating) => {
      if (validatingEmail !== validating) {
        setValidatingEmail(validating);
      }
    },
    [validatingEmail]
  );

  const onEmailBlur = useCallback(
    (e, onAsyncValidation) => {
      const email = e.target.value.trim();

      // Please run async validations only if there is a text input
      if (email.length) {
        if (!online) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Can't validate email while offline"
          });
          return;
        }

        onAsyncValidation({ asyncValidating: true });
        asyncValidate(getPath("validateEmail").as, { email }).then((response) => {
          if (response.success && response.response.reason.length) {
            onAsyncValidation({
              asyncValidating: true,
              asyncErrorMessage: response.response.did_you_mean
                ? `Did you mean ${response.response.did_you_mean}`
                : "Email is invalid"
            });
          } else {
            onAsyncValidation({ asyncValidating: false });
          }
        });
      } else {
        onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
      }
    },
    [asyncValidate, online]
  );

  return (
    <div className="assign-number-modal relay-modal">
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Send to teammate</div>
        <div className="close-button" onClick={closeModal} />
      </header>
      <div className="unlink-template-notification">
        <div className="unlink-msg-wrapper">
          <p>
            Enter your teammate&apos;s email below and we&apos;ll do well to send them all the necessary instructions
            for embedding the code on your website.
          </p>
        </div>
      </div>

      <Form
        onSubmit={sendToTeammate}
        subscription={FORM_SUBSCRIPTION}
        render={({ form, errors, submitting, handleSubmit, hasValidationErrors }) => (
          <>
            <div className="relay-modal-body form-body">
              <div className="input-group">
                <label className="input-label" htmlFor="chat-widget-select">
                  <div className="label-text">Email</div>
                </label>

                <EmailField
                  validateField
                  asyncValidateField
                  change={form.change}
                  error={errors.email}
                  onBlur={onEmailBlur}
                  className="input-text"
                  id="teammate-help-email"
                  containerClassName="send-code-input"
                  placeholder="Teammate's email address"
                  setIsAsyncValidatingState={setIsAsyncValidatingEmail}
                />
              </div>
            </div>
            <footer className="relay-modal-footer">
              <button type="button" onClick={closeModal} className="button is-outlined">
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="button is-link"
                disabled={submitting || hasValidationErrors || validatingEmail || !online}
              >
                Send to teammate
              </button>
            </footer>
          </>
        )}
      />
    </div>
  );
};

SendCodeToTeammateModal.defaultProps = {
  siteWidgetId: undefined
};

SendCodeToTeammateModal.propTypes = {
  siteWidgetId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  codeString: PropTypes.string.isRequired,
  emailEmbedDetails: PropTypes.func.isRequired
};

export default connect(null, { emailEmbedDetails, asyncValidate, openToastr })(SendCodeToTeammateModal);
