import PropTypes from "prop-types";
import { Field } from "react-final-form";

import DatePicker from "../../../../../components/inputs/datePicker";
import { CAMPAIGN_CALLBACK_TYPES } from "../../../../../lib/callUtil";
import SelectInput from "../../../../../components/inputs/selectInput/selectInput";

const AfterCallActions = ({ values, formChange }) => {
  const onChangeCallback = () => formChange("schedule_call_back", !values.schedule_call_back);
  const onChangeBlock = () => formChange("add_to_block_list", !values.add_to_block_list);
  const onChangeCallbackDate = (val) => formChange("callback_date", val);
  const onChangeDnc = () => formChange("add_to_dnc", !values.add_to_dnc);

  return (
    <div className="dropdown-menu-background">
      <div className="dropdown-menu-generic-header-container">
        <h6 className="dropdown-menu-generic-header">After-call actions</h6>
      </div>
      <div className="dropdown-menu-script-inner">
        <label className="container-check">
          <span>Schedule call back</span>
          <input type="checkbox" onChange={onChangeCallback} checked={values.schedule_call_back} />
          <span className="checkmark-check" />
        </label>
        {values.schedule_call_back && values.campaign_call && (
          <>
            <br />
            <div className="input-group">
              <label className="input-label">Select callback type</label>
              <Field
                darkMode
                name="callback_type"
                component={SelectInput}
                className="input-select"
                options={CAMPAIGN_CALLBACK_TYPES}
                placeholder="Select callback type"
              />
            </div>
          </>
        )}
        <div className="dropdown-menu-sub">
          {values.schedule_call_back && !values.campaign_call && (
            <>
              <label className="label-title">Date & Time</label>
              <Field
                withTime
                options={{
                  minDate: "today",
                  allowInput: false
                }}
                name="callback_date"
                component={DatePicker}
                className="dropdown-control"
                placeholder="Set date and time"
                onChange={(val) => onChangeCallbackDate(val)}
              />
            </>
          )}
          <label className="container-check">
            <span>Add to DNC</span>
            <input type="checkbox" onChange={onChangeDnc} checked={values.add_to_dnc} />
            <span className="checkmark-check" />
          </label>
          <label className="container-check">
            <span>Add to Blocklist</span>
            <input type="checkbox" onChange={onChangeBlock} checked={values.add_to_block_list} />
            <span className="checkmark-check" />
          </label>
        </div>
      </div>
    </div>
  );
};

AfterCallActions.propTypes = {
  formChange: PropTypes.func.isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default AfterCallActions;
