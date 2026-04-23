import PropTypes from "prop-types";
import { Field } from "react-final-form";

import ToTeam from "./toTeam";
import ToMember from "./toMember";
import ToIvrMenu from "./toIvrMenu";
import ToTextback from "./toTextback";
import ToSavedMessage from "./toSavedMessage";
// import ToExternalNumber from "./toExternalNumber";
import RadioInput from "../../../../components/inputs/radioInput";

const HandlingOptions = ({ form, auth, online, change, values, callableId, callSetting, callableType }) => (
  <div className="input-group">
    <label className="input-label">
      <span className="label-text">Configure handling option</span>
    </label>
    <p className="input-info-text">{`Set how incoming calls to this ${callableType} will be handled`}</p>
    <div className="radio-button-group y-axis">
      {callSetting.attributes.period === "within_office_hours" && (
        <div className="radio-button-wrapper">
          <Field
            type="radio"
            value="to_app"
            component={RadioInput}
            className="radio-button"
            label="Accept call In-app"
            name="incoming_call_action"
            labelClassName="radio-button-label"
            onChange={() => {
              change("incoming_call_action", "to_app");
              if (values.incoming_call_fallback_action) return;

              change("incoming_call_fallback_action", "to_voicemail");
            }}
          />
        </div>
      )}
      <ToTeam auth={auth} online={online} values={values} callableId={callableId} name="incoming_call_action" />
      <ToMember auth={auth} online={online} values={values} name="incoming_call_action" />
      <div className="radio-button-wrapper">
        <Field
          type="radio"
          value="to_voicemail"
          component={RadioInput}
          className="radio-button"
          name="incoming_call_action"
          label="Sent directly to voicemail"
          labelClassName="radio-button-label"
          onChange={() => {
            change("incoming_call_action", "to_voicemail");
            change("incoming_call_fallback_action", undefined);
          }}
        />
      </div>
      <ToSavedMessage form={form} online={online} values={values} name="incoming_call_action" />
      {/* <ToExternalNumber
        values={values}
        change={change}
        name="incoming_call_action"
      /> */}
      <ToTextback form={form} online={online} values={values} name="incoming_call_action" />
      <ToIvrMenu
        form={form}
        auth={auth}
        online={online}
        values={values}
        callableId={callableId}
        callSetting={callSetting}
        name="incoming_call_action"
        callableType={callableType}
      />
    </div>
  </div>
);

HandlingOptions.propTypes = {
  change: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  callableId: PropTypes.number.isRequired,
  callableType: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  callSetting: PropTypes.instanceOf(Object).isRequired
};

export default HandlingOptions;
