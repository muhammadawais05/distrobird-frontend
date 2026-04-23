import PropTypes from "prop-types";
import { Field } from "react-final-form";

import QueueCallback from "./queueCallback";
import CallWaitingTime from "./callWaitingTime";
import QueueToVoicemail from "./queueToVoicemail";
import Checkbox from "../../../../components/inputs/checkbox";
import NumberInput from "../../../../components/inputs/numberInput";
import { callSettingsFields } from "../../../../lib/resourceUtil/callSettings";
import SpeechComponent from "../../../../components/fields/speechComponent/index";

const CallWaitingAndQueue = ({ form, online, values, callableType, destroyMediaAttachment }) => {
  return (
    <>
      {callSettingsFields.waiting_time_limit[callableType] ? <CallWaitingTime values={values} /> : ""}
      {callSettingsFields.max_queue_size[callableType] ? (
        <>
          <div className="input-group">
            <label className="input-label">
              <span className="label-text">Maximum queue size</span>
            </label>
            <p className="input-info-text">
              Specify maximum number of callers that can wait in the queue at any given time
            </p>
            <div className="static-input-group">
              <Field
                min={1}
                isInteger
                name="max_queue_size"
                component={NumberInput}
                className="input-text static-right"
              />
              <div className="static-content right">contacts</div>
            </div>
          </div>
          <hr className="settings-divider" />
        </>
      ) : (
        ""
      )}
      {callSettingsFields.enable_queue_callback[callableType] ? (
        <QueueCallback form={form} online={online} values={values} callableType={callableType} />
      ) : (
        ""
      )}
      {callSettingsFields.enable_queue_to_voicemail[callableType] ? (
        <QueueToVoicemail form={form} values={values} />
      ) : (
        ""
      )}
      {callSettingsFields.allow_queuing_when_no_member_is_available[callableType] ? (
        <div className="input-group">
          <div className="checkbox-group">
            <Field
              type="checkbox"
              className="checkbox"
              component={Checkbox}
              labelclassname="checkbox-label"
              name="allow_queuing_when_no_member_is_available"
              label="<b>Allow callers to be placed in waiting queue when team members are unavailable</b>"
            />
          </div>
          <div className="input-sub-group offset">
            <p>
              Regardless of team members being off duty, callers will be placed in waiting queue. Please ensure you have
              set a waiting time limit to avoid endless wait times.
            </p>
          </div>
        </div>
      ) : (
        ""
      )}
      {callSettingsFields.preserve_queued_calls_after_closing_hours[callableType] ? (
        <div className="input-group">
          <div className="checkbox-group">
            <Field
              type="checkbox"
              className="checkbox"
              component={Checkbox}
              labelclassname="checkbox-label"
              name="preserve_queued_calls_after_closing_hours"
              label="<b>Let ongoing calls stay in queue even after closing hours</b>"
            />
          </div>
          <div className="input-sub-group offset">
            <p>
              Enable this to allow team members answer calls which were in the queue before closing hours. Please be
              aware that calls will still respect maximum call waiting time set earlier.
            </p>
          </div>
        </div>
      ) : (
        ""
      )}
      {callSettingsFields.notify_caller_of_queue_position[callableType] ? (
        <div className="input-group">
          <div className="checkbox-group">
            <Field
              type="checkbox"
              className="checkbox"
              component={Checkbox}
              labelclassname="checkbox-label"
              name="notify_caller_of_queue_position"
              label="<b>Notify callers of their position in the queue</b>"
            />
          </div>
        </div>
      ) : (
        ""
      )}
      {values.incoming_call_action === "to_app" ? (
        <>
          <hr className="settings-divider" />
          {callSettingsFields.call_waiting_greeting[callableType] ? (
            <div className="input-group">
              <label className="input-label">Set call waiting message</label>
              <div className="input-sub-group">
                <SpeechComponent
                  form={form}
                  withWrapper
                  online={online}
                  values={values}
                  allowDefaultOption
                  speech={values.call_waiting_greeting}
                  speechFieldName="call_waiting_greeting"
                  speechUrl={values.call_waiting_greeting_url}
                  speechUrlFieldName="call_waiting_greeting_url"
                  speechText={values.call_waiting_greeting_text}
                  formatFieldName="call_waiting_greeting_format"
                  speechTextFieldName="call_waiting_greeting_text"
                  speechTextFieldLabel="Enter call waiting message"
                  format={values.call_waiting_greeting_format.value}
                  voiceType={values.call_waiting_greeting_voice_type}
                  voiceTypeFieldName="call_waiting_greeting_voice_type"
                  formatLabel={`<span class="label-text">Select format for call waiting message</span>`}
                />
              </div>
            </div>
          ) : (
            ""
          )}
          {callSettingsFields.call_waiting_message[callableType] ? (
            <>
              <hr className="settings-divider" />
              <div className="input-group">
                <label className="input-label">Set call waiting music</label>
                <div className="input-sub-group">
                  <SpeechComponent
                    form={form}
                    withWrapper
                    online={online}
                    values={values}
                    allowDefaultOption
                    allowTextToSpeech={false}
                    speech={values.call_waiting_message}
                    speechFieldName="call_waiting_message"
                    speechUrl={values.call_waiting_message_url}
                    speechUrlFieldName="call_waiting_message_url"
                    speechText={values.call_waiting_message_text}
                    formatFieldName="call_waiting_message_format"
                    speechTextFieldLabel="Enter call waiting music"
                    speechTextFieldName="call_waiting_message_text"
                    format={values.call_waiting_message_format.value}
                    voiceType={values.call_waiting_message_voice_type}
                    voiceTypeFieldName="call_waiting_message_voice_type"
                    formatLabel={`<span class="label-text">Select format for call waiting music</span>`}
                  />
                </div>
              </div>
            </>
          ) : (
            ""
          )}
          {callSettingsFields.call_hold_message[callableType] ? (
            <>
              <hr className="settings-divider" />
              <div className="input-group">
                <label className="input-label">Set call hold message</label>
                <div className="input-sub-group">
                  <SpeechComponent
                    form={form}
                    withWrapper
                    online={online}
                    values={values}
                    allowDefaultOption
                    allowTextToSpeech={false}
                    speech={values.call_hold_message}
                    speechFieldName="call_hold_message"
                    speechUrl={values.call_hold_message_url}
                    speechUrlFieldName="call_hold_message_url"
                    speechText={values.call_hold_message_text}
                    formatFieldName="call_hold_message_format"
                    speechTextFieldName="call_hold_message_text"
                    format={values.call_hold_message_format.value}
                    speechTextFieldLabel="Enter call hold message"
                    voiceType={values.call_hold_message_voice_type}
                    voiceTypeFieldName="call_hold_message_voice_type"
                    formatLabel={`<span class="label-text">Select format for call hold message</span>`}
                  />
                </div>
              </div>
            </>
          ) : (
            ""
          )}
        </>
      ) : (
        ""
      )}
    </>
  );
};

CallWaitingAndQueue.propTypes = {
  online: PropTypes.bool.isRequired,
  callableType: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  destroyMediaAttachment: PropTypes.func.isRequired
};

export default CallWaitingAndQueue;
