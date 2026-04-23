import { Field, FormSpy } from "react-final-form";

import FormLabel from "../formLabel";
import TextArea from "../inputs/textarea";
import CheckboxSlider from "../inputs/checkboxSlider";

const PaymentConfirmationFields = () => {
  return (
    <FormSpy subscriptions={{ values: true }}>
      {({ values }) => {
        const { send_email_confirmation, send_sms_confirmation } = values;
        return (
          <>
            <div className="input-group">
              <FormLabel label="Email confirmation" />
              <div className="toggle-block">
                <Field
                  className="check"
                  component={CheckboxSlider}
                  labelClassName="toggle-text"
                  name="send_email_confirmation"
                  label={`Customers will${
                    send_email_confirmation ? " " : " not "
                  }receive email confirmations of payment after each transaction.`}
                />
              </div>
            </div>
            <div className="input-group">
              <FormLabel label="Sms confirmation" />
              <div className="toggle-block">
                <Field
                  className="check"
                  component={CheckboxSlider}
                  labelClassName="toggle-text"
                  name="send_sms_confirmation"
                  label={`Customers will${
                    send_sms_confirmation ? " " : " not "
                  }receive sms confirmations of payment after each transaction.`}
                />
              </div>
            </div>
            {send_sms_confirmation && (
              <div className="input-group">
                <FormLabel label="Sms confirmation" showTooltip />
                <Field
                  component={TextArea}
                  name="sms_confirmation"
                  className="input-textarea"
                  validate={(value) =>
                    value ? undefined : "This field is required"
                  }
                />
              </div>
            )}
          </>
        );
      }}
    </FormSpy>
  );
};

export default PaymentConfirmationFields;
