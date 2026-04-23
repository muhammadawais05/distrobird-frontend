import { Field } from "react-final-form";
import NumberInput from "../../../../../../components/inputs/numberInput";

const Delay = () => {
  return (
    <div className="input-group">
      <label className="input-label" htmlFor="max-calls-number">
        <div className="label-text">Delay</div>
      </label>
      <div className="custom-rules-container">
        <span>If no reply in&nbsp;&nbsp;</span>
        <Field isInteger min={1} name="delay_days" className="input-text" component={NumberInput} />
        <span>&nbsp;&nbsp;day(s)&nbsp;&nbsp;</span>
        <Field min={1} max={23} isInteger name="delay_hours" className="input-text" component={NumberInput} />
        <span>&nbsp;&nbsp;hour(s)</span>
      </div>
    </div>
  );
};

Delay.propTypes = {};

export default Delay;
