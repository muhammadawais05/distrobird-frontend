import { Field } from "react-final-form";
import NumberInput from "../../../../../../components/inputs/numberInput";
import SelectField from "../../../../../../components/fields/selectField";
import { campaignPeriodUnitOptions } from "../../../../../../lib/resourceUtil/campaign";

const Attribution = () => {
  return (
    <div className="input-group">
      <label className="input-label">
        <div className="label-text">Attribution</div>
      </label>
      <div className="static-input-group full-width">
        <Field
          min={1}
          isInteger
          name="attribution_time"
          component={NumberInput}
          className="input-text static-right"
          validate={(val) => (val ? undefined : "Required")}
        />
        <div className="select-option content-right">
          <SelectField name="attribution_period" options={campaignPeriodUnitOptions} />
        </div>
      </div>
      <span className="input-info">Time within which to expect response from contact</span>
    </div>
  );
};

Attribution.propTypes = {};

export default Attribution;
