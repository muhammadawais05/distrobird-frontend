import PropTypes from "prop-types";
import { useMemo } from "react";

import Image from "../../../../../components/image";
import NumberInput from "../../../../../components/inputs/numberInput";
import counterSubImage from "../../../../../public/images/counter-sub.svg";
import counterAddImage from "../../../../../public/images/counter-add.svg";

const NumberOfLicenses = ({ form, stbpp, values, platformSubscription }) => {
  const minimumNumberOfLicenses = useMemo(
    () => (platformSubscription ? 1 : stbpp.attributes.restrictions.min_licenses),
    [platformSubscription, stbpp.attributes.restrictions.min_licenses]
  );
  const maximumNumberOfLicenses = useMemo(() => {
    if (stbpp.attributes.restrictions.max_licenses) {
      return platformSubscription
        ? stbpp.attributes.restrictions.max_licenses - platformSubscription.attributes.licenses_count
        : stbpp.attributes.restrictions.max_licenses;
    }
    return undefined;
  }, [platformSubscription, stbpp.attributes.restrictions.max_licenses]);

  const onChange = (value) => {
    if (value && value >= minimumNumberOfLicenses && (!maximumNumberOfLicenses || value <= maximumNumberOfLicenses)) {
      form.change("quantity", value);
    }
  };

  return (
    <div className="single-line-child">
      <label className="input-label" htmlFor="number-of-seats">
        <div className="label-text">Number of seats</div>
      </label>
      <div className="counter-input-group">
        <div className="counter-action">
          <Image src={counterSubImage} alt="counter reduce action icon" onClick={() => onChange(values.quantity - 1)} />
        </div>
        <NumberInput
          name="quantity"
          value={values.quantity}
          min={minimumNumberOfLicenses}
          className="input-text counter-input"
          onChange={(e) => onChange(e.target.value)}
        />
        <div className="counter-action">
          <Image alt="counter add action icon" src={counterAddImage} onClick={() => onChange(values.quantity + 1)} />
        </div>
      </div>
    </div>
  );
};

NumberOfLicenses.defaultProps = {
  platformSubscription: undefined
};

NumberOfLicenses.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired,
  stbpp: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  platformSubscription: PropTypes.instanceOf(Object)
};

export default NumberOfLicenses;
