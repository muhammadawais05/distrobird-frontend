import PropTypes from "prop-types";

import Image from "../../../../components/image";
import { doNothing } from "../../../../lib/object";
import NumberInput from "../../../../components/inputs/numberInput";
import counterSubImage from "../../../../public/images/counter-sub.svg";
import counterAddImage from "../../../../public/images/counter-add.svg";

const Quantity = ({ form, stbpp, values }) => {
  const onChange = (value) => {
    if (value > 0) {
      form.change("quantity", value);
    }
  };

  return (
    <div className="single-line-child">
      <label className="input-label" htmlFor="number-of-seats">
        <div className="label-text">Quantity</div>
      </label>
      <div className="counter-input-group">
        <div className="counter-action">
          <Image alt="counter reduce action icon" src={counterSubImage} onClick={() => onChange(values.quantity - 1)} />
        </div>
        <NumberInput
          disabled
          name="quantity"
          onChange={doNothing}
          className="input-text counter-input"
          value={values.quantity * stbpp.attributes.restrictions.num_of_units}
        />
        <div className="counter-action">
          <Image alt="counter add action icon" src={counterAddImage} onClick={() => onChange(values.quantity + 1)} />
        </div>
      </div>
    </div>
  );
};

Quantity.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired,
  stbpp: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default Quantity;
