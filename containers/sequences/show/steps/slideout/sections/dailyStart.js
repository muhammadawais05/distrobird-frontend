import PropTypes from "prop-types";
import { Field } from "react-final-form";

import RadioInput from "../../../../../../components/inputs/radioInput";
import NumberInput from "../../../../../../components/inputs/numberInput";
import { orgVocab } from "../../../../../../lib/resourceUtil/organization";
import { dailyStartOptions } from "../../../../../../lib/resourceUtil/campaign";

const DailyStart = ({ auth, values }) => {
  const contactsVocab = orgVocab(auth).contacts;

  return (
    <div className="input-group">
      <label className="input-label" htmlFor="max-calls-number">
        <div className="label-text">Daily start count</div>
      </label>
      <p className="input-info-text">
        The maximum number of {contactsVocab.toLowerCase()} that will
        automatically be added to this step of the sequence per day
      </p>
      {dailyStartOptions.map((option) => (
        <div key={option.value} className="radio-button-group y-axis">
          <div className="radio-button-wrapper">
            <Field
              type="radio"
              value={option.value}
              label={option.label}
              component={RadioInput}
              className="radio-button"
              name="daily_start_period"
              labelClassName="radio-button-label"
            />
          </div>
        </div>
      ))}
      {values.daily_start_period === "day" && (
        <div className="input-sub-group singline offset is-top">
          <div className="radio-button-group y-axis">
            <div className="input-sub-group halfed">
              <div className="static-input-group">
                <Field
                  min={1}
                  isInteger
                  type="text"
                  component={NumberInput}
                  name="daily_start_count"
                  className="input-text static-right"
                  validate={(val) => (val ? undefined : "Enter a value")}
                />
                <div className="static-content right">{contactsVocab}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

DailyStart.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default DailyStart;
