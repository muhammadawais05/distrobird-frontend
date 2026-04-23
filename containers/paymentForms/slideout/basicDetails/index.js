import PropTypes from "prop-types";
import { Field } from "react-final-form";

import PaymentFormItems from "./items";
import { urlValidator } from "../../../../lib/object";
import FormLabel from "../../../../components/formLabel";
import TextArea from "../../../../components/inputs/textarea";
import Checkbox from "../../../../components/inputs/checkbox";
import TextInput from "../../../../components/inputs/textInput";
import AsyncValidateTextInput from "../../../../components/fields/asyncTextInput";

const PaymentFormBasicDetailsTab = ({
  form,
  auth,
  online,
  validateName,
  setIsAsyncValidatingName
}) => (
  <>
    <div className="input-group">
      <FormLabel label="Form Name" showTooltip />
      <AsyncValidateTextInput
        name="name"
        onBlur={validateName}
        id="payment-form-name"
        className="input-text"
        placeholder="Enter form name"
        setAsyncValidatingState={setIsAsyncValidatingName}
        onChange={e => form.change("name", e.target.value)}
        validate={value => (value ? undefined : "This field is required")}
      />
    </div>
    <div className="input-group">
      <FormLabel label="Description" showTooltip />
      <Field
        name="description"
        component={TextArea}
        className="input-textarea"
      />
    </div>
    <PaymentFormItems auth={auth} online={online} />
    {/*This will be back when we support multi item payments*/}
    {/*<div className="input-group">*/}
    {/*  <AdditionalFees form={form} />*/}
    {/*</div>*/}
    <div className="input-group">
      <FormLabel label="Payment domain" showTooltip />
      <Field
        name="domain"
        component={TextInput}
        className="input-text"
        placeholder={`https://www.${auth.organization.attributes.name
          .toLowerCase()
          .replace(/\s/g, "")}.com`}
        validate={value => {
          if (!value) return "This field is required";

          if (!urlValidator(value)) return "Invalid domain";

          return /(https:\/\/|localhost:)/.test(value)
            ? undefined
            : "Unsecure domain";
        }}
      />
    </div>
    <div className="input-group">
      <div className="checkbox-group">
        <Field
          type="checkbox"
          component={Checkbox}
          className="checkbox"
          labelclassname="checkbox-label"
          name="allow_customer_cover_transaction_fee"
          label="Allow Customer Cover Transaction Fee"
        />
      </div>
    </div>
    <div className="input-group">
      <div className="checkbox-group">
        <Field
          type="checkbox"
          component={Checkbox}
          name="collect_billing_address"
          label="Collect billing address"
          labelclassname="checkbox-label"
        />
      </div>
    </div>
  </>
);

PaymentFormBasicDetailsTab.propTypes = {
  online: PropTypes.bool.isRequired,
  validateName: PropTypes.func.isRequired,
  form: PropTypes.objectOf(PropTypes.any).isRequired,
  auth: PropTypes.objectOf(PropTypes.any).isRequired,
  setIsAsyncValidatingName: PropTypes.func.isRequired
};

export default PaymentFormBasicDetailsTab;
