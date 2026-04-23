import PropTypes from "prop-types";
import { useMemo } from "react";
import { Field } from "react-final-form";

import { periodOptions } from "../../../../../lib/resourceUtil/billing";
import SelectInput from "../../../../../components/inputs/selectInput/selectInput";

const BillingFrequency = ({ stbpp, platformSubscription }) => {
  const options = useMemo(() => {
    const { plans } = stbpp.attributes.restrictions;
    return plans.map((plan) => periodOptions[plan]);
  }, [stbpp.attributes.restrictions]);

  return (
    <div className="single-line-child">
      <label className="input-label">
        <div className="label-text">Billing frequency</div>
      </label>

      <Field
        options={options}
        component={SelectInput}
        name="billing_frequency"
        className="select-option"
        disabled={!!platformSubscription}
      />
    </div>
  );
};

BillingFrequency.defaultProps = {
  platformSubscription: undefined
};

BillingFrequency.propTypes = {
  stbpp: PropTypes.instanceOf(Object).isRequired,
  platformSubscription: PropTypes.instanceOf(Object)
};

export default BillingFrequency;
