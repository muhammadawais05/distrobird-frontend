import PropTypes from "prop-types";
import { Field } from "react-final-form";

import ToTeam from "./toTeam";
import ToMember from "./toMember";
import ToTextback from "./toTextback";
import ToSavedMessage from "./toSavedMessage";
// import ToExternalNumber from "./toExternalNumber";
import { checkMemberCan } from "../../../common/can/member";
import RadioInput from "../../../../components/inputs/radioInput";
import { CHOOSE_FALLBACK_HANDLING_OPTION } from "../../../../config/ability/constants";
import FeatureUpgradeTrigger from "../../../../components/payment/featureUpgradeTrigger2";

const FallbackOptions = ({ auth, form, online, values, callableId, callableType }) => {
  const canChooseFallbackOption = checkMemberCan({
    auth,
    permissionType: "license",
    actions: [CHOOSE_FALLBACK_HANDLING_OPTION]
  });

  return (
    <>
      <hr className="settings-divider" />
      <div className={`input-group${canChooseFallbackOption ? "" : " disabled"}`}>
        <label className="input-label">
          <div className="label-text">Configure fallback option</div>
        </label>
        {!canChooseFallbackOption && (
          <FeatureUpgradeTrigger
            permissionValue
            productKey="voice"
            featureKey="custom_fallback"
            title="Get all fallback options and more"
            permissionKey="custom_fallback_routing_allowed"
          />
        )}
        <p className="input-info-text">
          Set what happens to calls when there are no available team members during office hours
        </p>
        <div className="radio-button-group y-axis">
          <ToTeam
            auth={auth}
            online={online}
            values={values}
            callableId={callableId}
            disabled={!canChooseFallbackOption}
            name="incoming_call_fallback_action"
          />
          <ToMember
            auth={auth}
            online={online}
            values={values}
            disabled={!canChooseFallbackOption}
            name="incoming_call_fallback_action"
          />
          <div className="radio-button-wrapper">
            <Field
              type="radio"
              value="to_voicemail"
              component={RadioInput}
              className="radio-button"
              label="Sent directly to voicemail"
              labelClassName="radio-button-label"
              disabled={!canChooseFallbackOption}
              name="incoming_call_fallback_action"
            />
          </div>
          <ToSavedMessage
            form={form}
            values={values}
            online={online}
            disabled={!canChooseFallbackOption}
            name="incoming_call_fallback_action"
          />
          {/* <ToExternalNumber
          values={values}
          change={change}
          disabled={!canChooseFallbackOption}
          name="incoming_call_fallback_action"
        /> */}
          <ToTextback
            form={form}
            values={values}
            online={online}
            disabled={!canChooseFallbackOption}
            name="incoming_call_fallback_action"
          />
        </div>
      </div>
    </>
  );
};

FallbackOptions.propTypes = {
  online: PropTypes.bool.isRequired,
  callableId: PropTypes.number.isRequired,
  callableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default FallbackOptions;
