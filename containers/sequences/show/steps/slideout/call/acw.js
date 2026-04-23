import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Image from "../../../../../../components/image";
import Checkbox from "../../../../../../components/inputs/checkbox";
import NumberInput from "../../../../../../components/inputs/numberInput";
import tooltipIconImage from "../../../../../../public/images/tooltip-icon.svg";

const Acw = ({ values }) => {
  return (
    <div className="input-group">
      <label className="input-label">
        <div className="label-text">After-Call-Work (ACW)</div>
        <div className="tooltip-group">
          <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
          <div className="tooltip" />
        </div>
      </label>
      <div className="input-sub-group">
        <label className="input-label">Time allowed for ACW on campaign calls</label>
        <div className="static-input-group">
          <Field
            min={0}
            isInteger
            name="acw_time"
            component={NumberInput}
            className="input-text static-right"
            validate={(val) => (val !== undefined ? undefined : " ")}
          />
          <div className="static-content right">mins</div>
        </div>
      </div>
      <div className="checkbox-group">
        <Field
          component={Checkbox}
          className="checkbox"
          name="allow_acw_override"
          labelclassname="checkbox-label"
          label="Allow reps override ACW time"
        />
      </div>
      {values.allow_acw_override ? (
        <div className="input-sub-group offset">
          <label className="input-label">Maximum ACW override time</label>
          <div className="static-input-group">
            <Field
              min={0}
              isInteger
              component={NumberInput}
              name="max_acw_override_time"
              className="input-text static-right"
              validate={(val) => (val !== undefined ? undefined : " ")}
            />
            <div className="static-content right">mins</div>
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

Acw.propTypes = {
  values: PropTypes.instanceOf(Object).isRequired
};

export default Acw;
