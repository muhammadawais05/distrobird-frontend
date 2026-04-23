import PropTypes from "prop-types";

import { Field } from "react-final-form";

import { WAIT_PERIODS_ARR } from "./config";
import NumberInput from "../../inputs/numberInput";
import SelectInput from "../../inputs/selectInput/selectInput";

const Wait = ({ disabled }) => {
  return (
    <div className="action-node-top">
      <div className="dropdown">
        <button
          type="button"
          disabled={disabled}
          aria-haspopup="true"
          aria-controls="dropdown-menu3"
          className="button is-outlined dropdown-trigger"
        >
          <span>
            <b>Wait</b>
          </span>
          <span className="icon is-small">
            <i className="fas fa-angle-down" aria-hidden="true" />
          </span>
        </button>
      </div>
      <div className="action-node-child input-group">
        <Field isInteger name="wait_time" disabled={disabled} component={NumberInput} className="input-text sm-input" />
        <Field
          name="wait_period"
          disabled={disabled}
          component={SelectInput}
          options={WAIT_PERIODS_ARR}
          className="select-option sm"
        />
      </div>
    </div>
  );
};

Wait.defaultProps = {
  disabled: false
};

Wait.propTypes = {
  disabled: PropTypes.bool
};

export default Wait;
