import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useRef, useCallback, useMemo } from "react";

import TeamsSearch from "../../../teams/teamsSearch";
import MembersSearch from "../../../members/membersSearch";
import TextArea from "../../../../components/inputs/textarea";
import ListWrapper from "../../../common/animations/listWrapper";
import SelectField from "../../../../components/fields/selectField";
import CheckboxSlider from "../../../../components/inputs/checkboxSlider";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import PhoneNumberField from "../../../../components/fields/phoneNumberField";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";
import SpeechComponent from "../../../../components/fields/speechComponent/index";
import { digits, keypressActions } from "../../../../lib/resourceUtil/callSettings";

const IvrKeys = ({ form, values, online, callableId, auth, callSetting }) => {
  const { ivr_keys: ivrKeys } = values;

  const teamSearchParams = useRef({
    team_id: callableId,
    type: "for_not_current_team"
  });

  const memberSearchParams = useRef({ type: "for_org_members" });

  const getRowProps = useCallback(
    () => ({
      className: "configure-keypress-block"
    }),
    []
  );

  const options = useMemo(() => {
    const arr = [...keypressActions];
    if (callSetting.attributes.period === "within_office_hours") return arr;

    arr.shift();
    return arr;
  }, [callSetting.attributes.period]);

  const renderRow = useCallback(
    (digit) => (
      <>
        <div className="single-line">
          <div className="single-line-child left">
            <div className="keypress-number">{digits[digit]}</div>
            <div className="select-option">
              <SelectField clearable options={options} name={`ivr_keys[${digit}].action`} />
            </div>
          </div>
          <div className="single-line-child right">
            <div className="toggle-block">
              <Field className="check" component={CheckboxSlider} name={`ivr_keys[${digit}].enabled`} />
            </div>
          </div>
        </div>
        {ivrKeys[digit].action?.value === "to_external_number" ? (
          <>
            <div className="input-sub-group single-line" />
            <div className="text-back-wrapper">
              <PhoneNumberField
                requiredField
                change={form.change}
                inputClassName="input-text"
                id={`ivr_keys[${digit}].external_number`}
                name={`ivr_keys[${digit}].external_number`}
              />
            </div>
          </>
        ) : (
          ""
        )}
        {ivrKeys[digit].action?.value === "to_saved_message" ? (
          <>
            <div className="input-sub-group single-line" />
            <div className="text-back-wrapper">
              <SpeechComponent
                form={form}
                online={online}
                values={values}
                speech={ivrKeys[digit].saved_message}
                speechTextFieldLabel="Enter saved message"
                speechUrl={ivrKeys[digit].saved_message_url}
                speechText={ivrKeys[digit].saved_message_text}
                format={ivrKeys[digit].saved_message_format.value}
                voiceType={ivrKeys[digit].saved_message_voice_type}
                speechFieldName={`ivr_keys[${digit}].saved_message`}
                speechUrlFieldName={`ivr_keys[${digit}].saved_message_url`}
                formatFieldName={`ivr_keys[${digit}].saved_message_format`}
                speechTextFieldName={`ivr_keys[${digit}].saved_message_text`}
                voiceTypeFieldName={`ivr_keys[${digit}].saved_message_voice_type`}
                formatLabel={`<span class="label-text">Select saved message format</span>`}
              />
            </div>
          </>
        ) : (
          ""
        )}
        {ivrKeys[digit].action?.value === "textback" ? (
          <>
            <div className="input-sub-group single-line" />
            <div className="text-back-wrapper">
              <SpeechComponent
                form={form}
                online={online}
                values={values}
                speech={ivrKeys[digit].textback_confirmation}
                speechTextFieldLabel="Enter textback confirmation"
                speechUrl={ivrKeys[digit].textback_confirmation_url}
                speechText={ivrKeys[digit].textback_confirmation_text}
                format={ivrKeys[digit].textback_confirmation_format.value}
                voiceType={ivrKeys[digit].textback_confirmation_voice_type}
                speechFieldName={`ivr_keys[${digit}].textback_confirmation`}
                speechUrlFieldName={`ivr_keys[${digit}].textback_confirmation_url`}
                formatFieldName={`ivr_keys[${digit}].textback_confirmation_format`}
                speechTextFieldName={`ivr_keys[${digit}].textback_confirmation_text`}
                voiceTypeFieldName={`ivr_keys[${digit}].textback_confirmation_voice_type`}
                formatLabel={`<span class="label-text">Select textback confirmation format</span>`}
              />
              <label className="input-label">
                <div className="label-text">Text-back Message</div>
              </label>
              <Field
                component={TextArea}
                className="input-textarea"
                name={`ivr_keys[${digit}].textback_message`}
                validate={(value) => (value ? undefined : "Text back is required")}
              />
            </div>
          </>
        ) : (
          ""
        )}
        {ivrKeys[digit].action?.value === "to_another_team" && (
          <>
            <div className="input-sub-group single-line" />
            <div className="text-back-wrapper">
              <label className="input-label">
                <span className="label-text">Select a team</span>
              </label>
              <Field
                clearable
                searchable
                auth={auth}
                cacheOptions
                online={online}
                component={TeamsSearch}
                params={teamSearchParams.current}
                name={`ivr_keys[${digit}].forward_team_id`}
                validate={(selected) => (selected?.value ? undefined : "Team is required")}
              />
            </div>
          </>
        )}
        {ivrKeys[digit].action?.value === "to_member" && (
          <>
            <div className="input-sub-group single-line" />
            <div className="text-back-wrapper">
              <label className="input-label">
                <span className="label-text">Select a team member</span>
              </label>
              <Field
                clearable
                searchable
                auth={auth}
                cacheOptions
                online={online}
                component={MembersSearch}
                params={memberSearchParams.current}
                name={`ivr_keys[${digit}].forward_org_member_id`}
                validate={(selected) => (selected?.value ? undefined : "Team member is required")}
              />
            </div>
          </>
        )}
      </>
    ),
    [auth, form, ivrKeys, online, values]
  );

  return (
    <>
      <AnimationWrapper>
        <CollapsibleWrapper element="label" wrapperClassName="input-label">
          <div className="label-text">Configure keypress</div>
        </CollapsibleWrapper>
      </AnimationWrapper>
      <AnimationWrapper>
        <ListWrapper renderRow={renderRow} getRowProps={getRowProps} resources={Object.keys(digits)} />
      </AnimationWrapper>
    </>
  );
};

IvrKeys.propTypes = {
  online: PropTypes.bool.isRequired,
  callableId: PropTypes.number.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  callSetting: PropTypes.instanceOf(Object).isRequired
};

export default IvrKeys;
