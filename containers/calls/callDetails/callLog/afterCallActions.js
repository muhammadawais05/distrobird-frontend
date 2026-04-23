import PropTypes from "prop-types";
import { Field } from "react-final-form";

import DatePicker from "../../../../components/inputs/datePicker";
import { CAMPAIGN_CALLBACK_TYPES } from "../../../../lib/callUtil";
import CheckboxSlider from "../../../../components/inputs/checkboxSlider";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";

const AfterCallActions = ({ values }) => {
  return (
    <div className="call-log-card">
      <div className="call-log-card-header">
        <div className="">
          <b>Aftercall actions</b>
        </div>
      </div>
      <div className="call-log-card-body">
        <div className="call-log-block">
          <div className="input-group">
            <div className="toggle-block">
              <Field
                className="check"
                name="schedule_call_back"
                label="Schedule call back"
                component={CheckboxSlider}
                labelClassName="toggle-text"
              />
            </div>
          </div>
        </div>
        {values.schedule_call_back && (
          <>
            <br />
            {values.campaign_call ? (
              <div className="call-log-block">
                <div className="input-group">
                  <label className="input-label">Choose callback type</label>
                  <Field
                    name="agent_callback"
                    component={SelectInput}
                    className="input-select"
                    options={CAMPAIGN_CALLBACK_TYPES}
                    placeholder="Select callback type"
                    validate={(val) => (val ? undefined : "Required")}
                  />
                </div>
              </div>
            ) : (
              <div className="call-log-block">
                <div className="input-group">
                  <label className="input-label">Date & Time</label>
                  <Field
                    withTime
                    name="callback_at"
                    options={{
                      minDate: "today",
                      allowInput: false
                    }}
                    component={DatePicker}
                    className="input-text"
                    placeholder="Set date and time"
                    validate={(val) => (val ? undefined : "Required")}
                  />
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

AfterCallActions.propTypes = {
  values: PropTypes.instanceOf(Object).isRequired
};

export default AfterCallActions;
