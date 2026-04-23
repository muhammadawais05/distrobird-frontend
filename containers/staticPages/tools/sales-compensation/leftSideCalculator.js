import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";
import { Field } from "react-final-form";

import {
  calculateOte,
  calculateQuota,
  calculateCommission,
  calculateCommissionRate,
  calculateVariableCompensationA,
  calculateVariableCompensationB
} from "./salesCompensationCalcs";
import LabelTooltip from "./labelTooltip";
import getPath from "../../../../config/url";
import EmailField from "../../../../components/fields/emailField";
import RangeInput from "../../../../components/inputs/rangeInput";
import SalesCalculatorNumberField from "./salesCalculatorNumberField";
import asyncValidate from "../../../../actions/utilities/asyncValidate";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";

const tabs = [
  {
    index: 1,
    title: "OTE"
  },
  {
    index: 2,
    title: "Sales Quota Planner"
  },
  {
    index: 3,
    title: "Commission Rate Planner"
  }
];

const LeftSideCalculator = ({
  form,
  online,
  quotas,
  errors,
  setTab,
  values,
  setSeries,
  currentTab,
  submitting,
  setCommission,
  asyncValidate,
  onQuotaSizeChange,
  hasValidationErrors
}) => {
  const [isAsyncValidatingEmail, setIsAsyncValidatingEmail] = useState(false);

  const onEmailBlur = (e, onAsyncValidation) => {
    const email = e.target.value.trim();

    // Please run async validations only if there is a text input
    if (email.length) {
      onAsyncValidation({ asyncValidating: true });

      asyncValidate(getPath("validateEmail").as, { email }).then((response) => {
        if (response.valid === false) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Enter a valid email ."
          });
        } else if (response.success) {
          const asyncErrorMessage = response.response.reason?.length
            ? response.response.did_you_mean
              ? `Did you mean ${response.response.did_you_mean}`
              : "Email is invalid"
            : "";
          onAsyncValidation({
            asyncErrorMessage,
            asyncValidating: !!asyncErrorMessage
          });
        } else {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Sorry, we could not validate email."
          });
        }
      });
    } else {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false
      });
    }
  };

  const setIsAsyncValidatingEmailState = (validating) => {
    if (isAsyncValidatingEmail !== validating) {
      setIsAsyncValidatingEmail(validating);
    }
  };

  const onQuotaChange = (e, val) => {
    form.change("quota", val);
    if (currentTab === 0) {
      const variableComp = calculateVariableCompensationA(val, values.quota_size.value, values.commission_rate);

      form.change("variable_comp", variableComp.toFixed(2) || 0);
      setSeries([variableComp || 0, parseFloat(values.base_salary) || 0]);

      const ote = calculateOte(variableComp, values.base_salary);
      form.change("ote", ote.toFixed(2) || 0);

      const comm = calculateCommission(val, values.commission_rate);
      setCommission(comm);
    } else if (currentTab === 2) {
      const commissionRate = calculateCommissionRate(values.variable_comp, val, values.quota_size.value);
      form.change("commission_rate", commissionRate.toFixed(2) || 0);
    }
  };

  const onBaseSalaryChange = (e, val) => {
    form.change("base_salary", val);
    if (currentTab === 0) {
      const ote = calculateOte(values.variable_comp, val);
      form.change("ote", ote.toFixed(2) || 0);
      setSeries([parseFloat(values.variable_comp) || 0, parseFloat(val) || 0]);
    } else if (currentTab === 1) {
      const variableComp = calculateVariableCompensationB(values.ote, val);
      form.change("variable_comp", variableComp > 0 ? variableComp.toFixed(2) : 0);

      const quota = calculateQuota(variableComp, values.commission_rate, values.quota_size.value);
      form.change("quota", quota.toFixed(2) || 0);
    } else if (currentTab === 2) {
      const variableComp = calculateVariableCompensationB(values.ote, val);
      form.change("variable_comp", variableComp > 0 ? variableComp.toFixed(2) : 0);

      const commissionRate = calculateCommissionRate(variableComp, values.quota, values.quota_size.value);
      form.change("commission_rate", commissionRate > 0 ? commissionRate.toFixed(2) : 0);
    }
  };

  const onOTEchange = (e, val) => {
    form.change("ote", val);

    if (currentTab === 1) {
      const variableComp = calculateVariableCompensationB(val, values.base_salary);
      form.change("variable_comp", variableComp.toFixed(2) || 0);

      const quota = calculateQuota(variableComp, values.commission_rate, values.quota_size.value);
      form.change("quota", quota.toFixed(2) || 0);
    } else if (currentTab === 2) {
      const variableComp = calculateVariableCompensationB(val, values.base_salary);
      form.change("variable_comp", variableComp > 0 ? variableComp.toFixed(2) : 0);

      const commissionRate = calculateCommissionRate(variableComp, values.quota, values.quota_size.value);
      form.change("commission_rate", commissionRate > 0 ? commissionRate.toFixed(2) : 0);
    }
  };

  const onCommissionRateChange = (val) => {
    form.change("commission_rate", val[0]);
    if (currentTab === 0) {
      const variableComp = calculateVariableCompensationA(values.quota, values.quota_size.value, val[0]);
      form.change("variable_comp", variableComp.toFixed(2));
      setSeries([parseFloat(variableComp || 0), parseFloat(values.base_salary || 0)]);

      const ote = calculateOte(variableComp, values.base_salary);
      form.change("ote", ote.toFixed(2));

      const comm = calculateCommission(values.quota, val[0]);
      setCommission(comm);
    } else if (currentTab === 1) {
      const quota = calculateQuota(values.variable_comp, val[0], values.quota_size.value);
      form.change("quota", quota.toFixed(2));
    }
  };

  return (
    <div className="calc-container-left">
      <div className="custom-tab-container bt-space top-sp">
        <ul className="custom-tabs">
          {tabs.map((item, index) => (
            <li
              key={item.index}
              onClick={() => setTab(index)}
              className={`custom-tab-item
                ${index === currentTab ? "active" : ""}
                `}
            >
              <a>{item.title}</a>
            </li>
          ))}
        </ul>
      </div>
      <div className="calc-input-group">
        <div className="input-group">
          <LabelTooltip
            info="The commission rate is what percent of every deal that a salesperson closes that they earn"
            label={() => (
              <Field
                options={quotas}
                name="quota_size"
                placeholder="Select"
                component={SelectInput}
                className="select-option"
                onChange={onQuotaSizeChange}
              />
            )}
          />
          <SalesCalculatorNumberField
            min={0}
            form={form}
            decimalPlaces={2}
            fieldName="quota"
            className="input-text"
            onChange={onQuotaChange}
            placeholder="Enter amount"
            disabled={currentTab === 1}
          />
        </div>
      </div>
      <div className="calc-input-group">
        <div className="input-group">
          <LabelTooltip
            label={() => "Commission rate"}
            info="The commission rate is what percent of every deal that a salesperson closes that they earn"
          />

          <Field
            step={0.1}
            minValue={0}
            maxValue={100}
            defaultValue={0}
            name="commission_rate"
            component={RangeInput}
            disabled={currentTab === 2}
            onChange={onCommissionRateChange}
            formatLabel={(value) => `${value || 0}%`}
          />
        </div>
      </div>
      <div className="calc-input-group">
        <div className="input-group">
          <LabelTooltip
            label={() => "Variable Comp."}
            info=" How much commission a salesperson earns per year if they hit 100% of their quota every period"
          />

          <SalesCalculatorNumberField
            min={0}
            disabled
            form={form}
            decimalPlaces={2}
            className="input-text"
            fieldName="variable_comp"
            placeholder="Enter amount"
          />
        </div>
      </div>
      <div className="calc-input-group">
        <div className="input-group">
          <LabelTooltip
            label={() => "Base Salary"}
            info="How much a salesperson earns as a base salary per year. This doesn’t include any commissions or bonuses"
          />

          <SalesCalculatorNumberField
            min={1}
            form={form}
            defaultValue={0}
            className="input-text"
            fieldName="base_salary"
            placeholder="Enter amount"
            onChange={onBaseSalaryChange}
          />
        </div>
      </div>
      <div className="calc-input-group">
        <div className="input-group">
          <LabelTooltip
            label={() => " On-Target Earnings"}
            info="How much a salesperson can expect to earn per year if they hit 100% of their quota. Calculated by adding base salary and variable comp."
          />

          <SalesCalculatorNumberField
            min={1}
            form={form}
            fieldName="ote"
            className="input-text"
            onChange={onOTEchange}
            placeholder="Enter amount"
            disabled={currentTab === 0}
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
        {/* TODO: add toaster pop-up for submitted */}
        <button
          type="submit"
          disabled={!online || submitting || hasValidationErrors || isAsyncValidatingEmail}
          className="button is-outlined is-large is-fullwidth"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

LeftSideCalculator.propTypes = {
  online: PropTypes.bool.isRequired,
  setTab: PropTypes.func.isRequired,
  setSeries: PropTypes.func.isRequired,
  submitting: PropTypes.bool.isRequired,
  currentTab: PropTypes.number.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  setCommission: PropTypes.func.isRequired,
  onQuotaSizeChange: PropTypes.func.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  hasValidationErrors: PropTypes.bool.isRequired,
  errors: PropTypes.instanceOf(Object).isRequired,
  quotas: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { asyncValidate })(LeftSideCalculator);
