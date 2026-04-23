import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Acw from "./acw";
import Csat from "./csat";
import VoiceMail from "./voiceMail";
import CallLimit from "./callLimit";
import CallRecord from "./callRecord";
import {
  isSendToApp,
  isSendToVoicemail,
  callSettingsFields,
  isSendToExternalNumber
} from "../../../../lib/resourceUtil/callSettings";
import Checkbox from "../../../../components/inputs/checkbox";
import useAppName from "../../../../components/hooks/useAppName";
import RangeInput from "../../../../components/inputs/rangeInput";
import NumberInput from "../../../../components/inputs/numberInput";

const AdvancedCallSettings = ({ auth, form, values, online, callableType }) => {
  const appName = useAppName();

  const isToApp = callableType === "organization" || isSendToApp(values);

  const isToVoicemail = callableType === "organization" || isSendToVoicemail(values);

  const isToExternalNumber = callableType === "organization" || isSendToExternalNumber(values);

  return (
    <>
      {isToApp && values.route_mode === "simultaneous" ? (
        <>
          <div className="input-group">
            <label className="input-label">
              <span className="label-text">Short abandoned calls</span>
            </label>
            <p className="input-info-text">
              {`Set a threshold within which calls will be identified as "short abandoned"`}
            </p>
            <div className="static-input-group">
              <span className="static-text">Under &nbsp;</span>
              <Field
                isInteger
                component={NumberInput}
                name="short_abandoned_threshold"
                className="input-text static-right"
                validate={(value) => (value ? undefined : "Required")}
              />
              <div className="static-content right">mins</div>
            </div>
          </div>
          <hr className="settings-divider" />
        </>
      ) : null}
      {/* {isToApp && (
        <>
          <CallLimit callableType={callableType} />
          <hr className="settings-divider" />
        </>
      )} */}
      {isToApp && callSettingsFields.ring_duration[callableType] ? (
        <>
          <div className="input-group">
            <label className="input-label">
              <div className="label-text">Ring Duration</div>
            </label>
            <p className="input-info-text">
              Choose how many seconds team phones and devices will ring before
              {` ${appName}`} assumes team members are unavailable
            </p>
            <Field
              step={15}
              maxValue={45}
              minValue={15}
              name="ring_duration"
              component={RangeInput}
              formatLabel={(value) => (value ? `${value}secs` : "")}
            />
          </div>
          <hr className="settings-divider" />
        </>
      ) : null}
      {isToVoicemail && callSettingsFields.voicemail_greeting[callableType] ? (
        <>
          <VoiceMail form={form} online={online} values={values} callableType={callableType} />
          <hr className="settings-divider" />
        </>
      ) : null}
      {isToApp && callSettingsFields.acw_time[callableType] ? (
        <>
          <Acw auth={auth} values={values} />
          <hr className="settings-divider" />
        </>
      ) : null}
      {(isToApp || isToExternalNumber) && callSettingsFields.record_call[callableType] ? (
        <>
          <CallRecord auth={auth} form={form} online={online} values={values} />
        </>
      ) : null}
      {isToApp ? (
        <>
          {callSettingsFields.allow_transfer_outside_organization[callableType] ? (
            <div className="input-group">
              <div className="checkbox-group">
                <Field
                  type="checkbox"
                  className="checkbox"
                  component={Checkbox}
                  labelclassname="checkbox-label"
                  name="allow_transfer_outside_organization"
                  label="<b>Allow team members to transfer calls outside of the company</b>"
                />
              </div>
            </div>
          ) : null}
          {callSettingsFields.allow_transfer_to_international_numbers[callableType] ? (
            <div className="input-group">
              <div className="checkbox-group">
                <Field
                  type="checkbox"
                  className="checkbox"
                  component={Checkbox}
                  labelclassname="checkbox-label"
                  name="allow_transfer_to_international_numbers"
                  label="<b>Allow transfers to international numbers</b>"
                />
              </div>
            </div>
          ) : null}
          {callSettingsFields.allow_dial_international_numbers[callableType] ? (
            <div className="input-group">
              <div className="checkbox-group">
                <Field
                  type="checkbox"
                  className="checkbox"
                  component={Checkbox}
                  labelclassname="checkbox-label"
                  name="allow_dial_international_numbers"
                  label="<b>Dial international numbers</b>"
                />
              </div>
            </div>
          ) : null}
          {callSettingsFields.notify_members_of_admin_presence[callableType] ? (
            <div className="input-group disabled">
              <div className="checkbox-group">
                <Field
                  disabled
                  type="checkbox"
                  className="checkbox"
                  component={Checkbox}
                  labelclassname="checkbox-label"
                  name="notify_members_of_admin_presence"
                  label='Notify members when an admin is listening in on their calls <span class="tagged">Upcoming</span>'
                />
              </div>
            </div>
          ) : null}
        </>
      ) : null}
      {isToApp &&
        (callSettingsFields.allow_transfer_outside_organization[callableType] ||
          callSettingsFields.allow_transfer_to_international_numbers[callableType] ||
          callSettingsFields.allow_dial_international_numbers[callableType] ||
          callSettingsFields.notify_members_of_admin_presence[callableType]) && <hr className="settings-divider" />}
      {isToApp && <Csat callableType={callableType} />}
    </>
  );
};

AdvancedCallSettings.propTypes = {
  online: PropTypes.bool.isRequired,
  callableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default AdvancedCallSettings;
