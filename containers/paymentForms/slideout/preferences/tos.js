import { Field, FormSpy } from "react-final-form";

import { urlValidator } from "../../../../lib/object";
import Checkbox from "../../../../components/inputs/checkbox";
import TextInput from "../../../../components/inputs/textInput";

const PaymentFormTos = () => (
  <div className="input-group">
    <div className="checkbox-group">
      <Field
        name="check_tos"
        type="checkbox"
        component={Checkbox}
        className="checkbox"
        label="Add Checkbox for Terms of Service"
        labelclassname="checkbox-label"
      />
    </div>
    <FormSpy subscription={{ values: true }}>
      {({ values }) => {
        return values.check_tos ? (
          <div className="static-input-group slide-down">
            <Field
              name="tos_link"
              className="input-text"
              component={TextInput}
              validate={value =>
                value && urlValidator(value) ? undefined : "Required"
              }
              placeholder="Enter link to ToS page (e.g https://www.example.com)"
            />
          </div>
        ) : (
          ""
        );
      }}
    </FormSpy>
  </div>
);

export default PaymentFormTos;
