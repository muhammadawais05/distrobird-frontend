import PropTypes from "prop-types";
import { Field } from "react-final-form";

import RangeInput from "../../../../components/inputs/rangeInput";
import EmailField from "../../../../components/fields/emailField";
import SalesCalculatorNumberField from "./salesCalculatorNumberField";

const LeftSideCalculator = ({
  form,
  online,
  errors,
  values,
  submitting,
  onEmailBlur,
  handleSubmit,
  hasValidationErrors,
  isAsyncValidatingEmail,
  setIsAsyncValidatingEmailState
}) => {
  return (
    <>
      <div className="calc-container-left">
        <h2 className="calc-title">Calculate your price</h2>
        <div className="calc-input-group">
          <div className="input-group">
            <label htmlFor="commision" className="input-label currency">
              <div className="label-text">How much income do you want to earn each month from commission?</div>
            </label>
            <SalesCalculatorNumberField
              min={0}
              required
              form={form}
              decimalPlaces={2}
              fieldName="income"
              className="input-text"
              placeholder="Enter amount"
            />
          </div>
        </div>

        <div className="calc-input-group">
          <div className="input-group">
            <label htmlFor="commision-rate" className="calc-input-label">
              What is your commission rate?
            </label>
            <Field
              step={1}
              minValue={0}
              maxValue={100}
              defaultValue={0}
              name="commission_rate"
              component={RangeInput}
              formatLabel={(value) => `${value || 0}%`}
            />
          </div>
        </div>
        <div className="calc-input-group">
          <div className="input-group">
            <label htmlFor="average-deal" className="input-label currency">
              <div className="label-text">What is your average deal value?</div>
            </label>
            <SalesCalculatorNumberField
              min={0}
              required
              form={form}
              decimalPlaces={2}
              className="input-text"
              fieldName="average_deal"
              placeholder="Enter amount"
            />
          </div>
        </div>
        <div className="calc-input-group">
          <div className="input-group">
            <label className="input-label" htmlFor="sale-duration">
              <div className="label-text">How many weeks does it usually take you to close a sale?</div>
            </label>
            <SalesCalculatorNumberField
              min={1}
              max={52}
              required
              form={form}
              className="input-text"
              placeholder="Enter amount"
              fieldName="number_of_weeks"
            />
          </div>
        </div>
        <div className="calc-input-group">
          <div className="input-group">
            <label className="input-label" htmlFor="email">
              <div className="label-text">
                From every 10 prospects you approach, how many become your customers within{" "}
                {values.number_of_weeks || "n/a"} weeks
              </div>
            </label>
            <SalesCalculatorNumberField
              min={1}
              max={10}
              required
              form={form}
              className="input-text"
              placeholder="Enter amount"
              fieldName="number_of_prospects"
            />
          </div>
        </div>
        <div className="input-group">
          <label className="input-label" htmlFor="partner-email">
            <div className="label-text">Email</div>
          </label>
          <EmailField
            validateField
            id="workflow-name"
            asyncValidateField
            change={form.change}
            onBlur={onEmailBlur}
            error={errors.email}
            className="input-text"
            placeholder="Enter email"
            setIsAsyncValidatingState={setIsAsyncValidatingEmailState}
          />
        </div>

        <div className="calc-input-group">
          <button
            type="submit"
            disabled={!online || submitting || hasValidationErrors || isAsyncValidatingEmail}
            onClick={handleSubmit}
            className="button is-outlined is-large is-fullwidth"
          >
            Submit
          </button>
        </div>
      </div>
    </>
  );
};

LeftSideCalculator.propTypes = {
  online: PropTypes.bool.isRequired,
  submitting: PropTypes.bool.isRequired,
  onEmailBlur: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  hasValidationErrors: PropTypes.bool.isRequired,
  errors: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  isAsyncValidatingEmail: PropTypes.bool.isRequired,
  setIsAsyncValidatingEmailState: PropTypes.func.isRequired
};

export default LeftSideCalculator;
