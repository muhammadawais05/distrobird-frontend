import PropTypes from "prop-types";
import { Form } from "react-final-form";
import { useRef, useState } from "react";

import SmsField from "./smsField";
import EmailField from "./emailField";
import { FORM_WITH_VALUES } from "../../../config/form";
import { dispatchOtherReplay } from "../../../lib/object";
import useOrgBalance from "../../../components/hooks/useOrgBalance";

const SendTestModal = ({ auth, type, online, onClose, sendTestMessage }) => {
  const initialValueFunction = () => {
    let data;
    if (type === "sms") {
      data = { phone_numbers: { [auth.member.attributes.phone_number]: true } };
    } else {
      data = { emails: [{ name: auth.user.attributes.email }] };
    }
    return data;
  };

  const initialValues = useRef(initialValueFunction());

  const [validatingEmail, setValidatingEmail] = useState(false);

  const { hasCredit, toggleAddCredit } = useOrgBalance();

  const onSubmit = (values) => {
    if (!online) return undefined;

    toggleAddCredit();
    if (!hasCredit) return;

    dispatchOtherReplay(onSubmit, values);

    const data = {};
    if (values.phone_numbers) {
      data.phone_numbers = Object.keys(values.phone_numbers).map((phoneNumber) => ({
        name: phoneNumber
      }));
      data.number_id = values.source.value;
    } else {
      data.emails = [...values.emails];
      data.email_inbox_assignable_id = values.source.value;
    }
    return sendTestMessage(data);
  };

  const validate = ({ source, emails, phone_numbers }) => {
    const errors = {};

    if (!source) errors.source = "Required";

    if (!emails?.length && !Object.keys(phone_numbers || {}).length) errors.channels = "Required";

    return errors;
  };

  return (
    <section className="relay-modal-wrapper">
      <Form
        validate={validate}
        onSubmit={onSubmit}
        subscription={FORM_WITH_VALUES}
        initialValues={initialValues.current}
        render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
          return (
            <form onSubmit={handleSubmit}>
              <div className="create-folder-modal relay-modal">
                <header className="relay-modal-header">
                  <div className="relay-modal-header-text">Send Test</div>
                  <div className="close-button" onClick={onClose} />
                </header>
                <div className="relay-modal-body form-body">
                  {type === "email" ? (
                    <EmailField
                      auth={auth}
                      form={form}
                      online={online}
                      values={values}
                      validatingEmail={validatingEmail}
                      setValidatingEmail={setValidatingEmail}
                    />
                  ) : (
                    <SmsField auth={auth} form={form} values={values} online={online} />
                  )}
                </div>
                <footer className="relay-modal-footer">
                  <button type="button" onClick={onClose} disabled={submitting} className="button is-outlined">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={`button is-link${submitting ? " is-loading-custom" : ""}`}
                    disabled={submitting || validatingEmail || hasValidationErrors}
                  >
                    Send Test
                  </button>
                </footer>
              </div>
            </form>
          );
        }}
      />
    </section>
  );
};

SendTestModal.defaultProps = {
  type: undefined
};

SendTestModal.propTypes = {
  type: PropTypes.string,
  online: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  sendTestMessage: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default SendTestModal;
