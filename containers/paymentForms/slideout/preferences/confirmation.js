import { Field, FormSpy } from "react-final-form";

import { urlValidator } from "../../../../lib/object";
import FormLabel from "../../../../components/formLabel";
import TextInput from "../../../../components/inputs/textInput";
import useAppName from "../../../../components/hooks/useAppName";
import RadioInput from "../../../../components/inputs/radioInput";

const PaymentFormConfirmationPage = () => {
  const appName = useAppName();

  return (
    <div className="input-group">
      <FormLabel label="Confirmation Page" showTooltip />
      <div className="radio-button-group y-axis">
        <div className="radio-button-wrapper">
          <Field
            type="radio"
            component={RadioInput}
            name="confirmation_page"
            className="radio-button"
            value="in_app_confirmation"
            labelclassname="radio-button-label"
            label={`Proceed to ${appName} confirmation page`}
          />
        </div>
        <div className="radio-button-wrapper">
          <Field
            type="radio"
            component={RadioInput}
            name="confirmation_page"
            className="radio-button"
            value="external_confirmation"
            label="Redirect to external link"
            labelclassname="radio-button-label"
          />
        </div>
        <FormSpy subscription={{ values: true }}>
          {({ values }) => {
            return values.confirmation_page === "external_confirmation" ? (
              <div className="static-input-group slide-down">
                <Field
                  component={TextInput}
                  className="input-text"
                  name="external_confirmation_link"
                  validate={(value) => (value && urlValidator(value) ? undefined : "Required")}
                  placeholder="enter external link (e.g https://www.example.com)"
                />
              </div>
            ) : (
              ""
            );
          }}
        </FormSpy>
      </div>
    </div>
  );
};

export default PaymentFormConfirmationPage;
