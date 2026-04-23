import PropTypes from "prop-types";
import { Field } from "react-final-form";

import ItemAmounts from "./amounts";
import {
  smsPaymentFrequencies,
  showTotalFormatOptions
} from "../../../../lib/resourceUtil/products";
import ItemPaymentFrequency from "./paymentFrequency";
import FormLabel from "../../../../components/formLabel";
import Checkbox from "../../../../components/inputs/checkbox";
import SelectField from "../../../../components/fields/selectField";
import NumberInput from "../../../../components/inputs/numberInput";
import CheckboxSlider from "../../../../components/inputs/checkboxSlider";
import AdditionalFees from "../../../../components/payment/additionalFees";
import AsyncValidateTextInput from "../../../../components/fields/asyncTextInput";

const ItemAmountsTab = ({
  form,
  values,
  removeItemAmount,
  deletingItemAmount,
  validateItemSmsKeyword,
  setIsAsyncValidatingSmsKeyword
}) => {
  return (
    <>
      <div className="input-group">
        <FormLabel label="Amount" showTooltip />
        <ItemAmounts
          values={values}
          removeItemAmount={removeItemAmount}
          deletingItemAmount={deletingItemAmount}
        />
        <div className="checkbox-group">
          <Field
            type="checkbox"
            component={Checkbox}
            className="checkbox"
            labelClassName="checkbox-label"
            name="allow_customer_specify_different_amount"
            label="Allow customer to specify a different amount"
            onChange={(event) => {
              const {
                target: { checked }
              } = event;
              form.change("allow_customer_specify_different_amount", checked);
              if (!checked && !values.item_amounts.length) {
                form.change("item_amounts", [{}]);
              }
            }}
          />
        </div>
        <AdditionalFees form={form} />
      </div>
      <ItemPaymentFrequency form={form} values={values} />
      <div className="toggle-block">
        <Field
          className="check"
          name="allow_sms_payments"
          component={CheckboxSlider}
          labelClassName="toggle-text"
          label="Enable SMS payment for this item"
          onChange={(event) => {
            const {
              target: { checked }
            } = event;
            form.change("allow_sms_payments", checked);
            if (
              !values.sms_payment_frequency &&
              values.payment_frequency.value ===
                "allow_customer_specify_payment_frequency"
            ) {
              form.change("sms_payment_frequency", smsPaymentFrequencies[0]);
            }
          }}
        />
      </div>
      {values.allow_sms_payments ? (
        <div className="input-group">
          <FormLabel label="Item Keyword" showTooltip />
          <AsyncValidateTextInput
            placeholder=""
            id="sms-keyword"
            name="sms_keyword"
            className="input-text"
            onBlur={validateItemSmsKeyword}
            validate={(value) => (value ? undefined : " ")}
            setAsyncValidatingState={setIsAsyncValidatingSmsKeyword}
            onChange={(e) => form.change("sms_keyword", e.target.value)}
          />
        </div>
      ) : (
        ""
      )}
      {values.allow_sms_payments &&
      values.payment_frequency.value ===
        "allow_customer_specify_payment_frequency" ? (
        <ItemPaymentFrequency forSms form={form} values={values} />
      ) : (
        ""
      )}
      <div className="input-group">
        <FormLabel
          label="Choose how to show total amount collected"
          showTooltip
        />
        <SelectField
          name="show_total_format"
          className="select-option"
          options={showTotalFormatOptions}
        />
        {values.show_total_format.value === "show_total_collected_and_goal" ? (
          <div className="input-sub-group">
            <div className="input-sub-group-child">
              <label className="input-label">Please enter a goal amount:</label>
              <div className="static-input-group slide-down small">
                <Field
                  name="goal"
                  decimalPlaces={2}
                  component={NumberInput}
                  className="input-text static-left"
                  validate={(value) => (value ? undefined : " ")}
                />
              </div>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
    </>
  );
};

ItemAmountsTab.propTypes = {
  removeItemAmount: PropTypes.func.isRequired,
  deletingItemAmount: PropTypes.bool.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  validateItemSmsKeyword: PropTypes.func.isRequired,
  setIsAsyncValidatingSmsKeyword: PropTypes.func.isRequired
};

export default ItemAmountsTab;
