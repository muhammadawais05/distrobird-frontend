import PropTypes from "prop-types";
import { Field } from "react-final-form";
// import { FieldArray } from "react-final-form-arrays";

// import { emailValidator } from "../../../../lib/object";
import Checkbox from "../../../../components/inputs/checkbox";
// import TextInput from "../../../../components/inputs/textInput";
// import AnimationWrapper from "../../../common/animations/animationWrapper";
// import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";
import { callSettingsFields } from "../../../../lib/resourceUtil/callSettings";
import SpeechComponent from "../../../../components/fields/speechComponent/index";

const VoiceMail = ({ form, online, values, callableType }) => (
  <>
    <div className="input-group">
      <label className="input-label">
        <div className="label-text">Voicemail greeting</div>
      </label>
      <p className="input-info-text">
        When a caller is redirected to voicemail, they will hear a voicemail greeting before they leave their voicemail
      </p>
      <div className="input-sub-group">
        <SpeechComponent
          withWrapper
          form={form}
          online={online}
          values={values}
          allowDefaultOption
          speech={values.voicemail_greeting}
          speechFieldName="voicemail_greeting"
          speechUrl={values.voicemail_greeting_url}
          speechUrlFieldName="voicemail_greeting_url"
          speechText={values.voicemail_greeting_text}
          formatFieldName="voicemail_greeting_format"
          speechTextFieldName="voicemail_greeting_text"
          speechTextFieldLabel="Enter voicemail greeting"
          format={values.voicemail_greeting_format.value}
          voiceType={values.voicemail_greeting_voice_type}
          voiceTypeFieldName="voicemail_greeting_voice_type"
          formatLabel={`<span class="label-text">Select format for voicemail greeting audio</span>`}
        />
      </div>
    </div>
    {callSettingsFields.enable_email_notifications_for_voicemail[callableType] ? (
      <div className="input-group">
        <div className="checkbox-group">
          <Field
            type="checkbox"
            className="checkbox"
            component={Checkbox}
            labelclassname="checkbox-label"
            name="enable_email_notifications_for_voicemail"
            label="<b>Enable email notifications for voicemail</b>"
            onChange={() => {
              if (!values.voicemail_notification_emails.length && !values.enable_email_notifications_for_voicemail) {
                form.change("voicemail_notification_emails", [""]);
              }
              form.change("enable_email_notifications_for_voicemail", !values.enable_email_notifications_for_voicemail);
            }}
          />
        </div>
        {/* <AnimationWrapper>
          {values.enable_email_notifications_for_voicemail ? (
            <CollapsibleWrapper>
              <FieldArray name="voicemail_notification_emails">
                {({ fields }) => (
                  <>
                    {fields.map((field, index) => (
                      <div className="input-sub-group offset" key={field}>
                        <Field
                          key={field}
                          name={field}
                          component={TextInput}
                          className="input-text"
                          placeholder="Enter recipient email address"
                          validate={(value) => {
                            if (!value) return "Email is required";
                            if (!emailValidator(value)) return "Invalid email";
                            return undefined;
                          }}
                        />
                        <p className="settings-addition-link">
                          {index === fields.value.length - 1 ? (
                            <>
                              <a className="form-link addition" onClick={() => fields.push("")}>
                                + Add new email
                              </a>
                              {fields.value.length > 1 ? <>&nbsp; • &nbsp;</> : ""}
                            </>
                          ) : null}
                          {fields.value.length > 1 ? (
                            <a className="" onClick={() => fields.remove(index)}>
                              Remove email
                            </a>
                          ) : (
                            ""
                          )}
                        </p>
                      </div>
                    ))}
                  </>
                )}
              </FieldArray>
            </CollapsibleWrapper>
          ) : null}
        </AnimationWrapper> */}
      </div>
    ) : (
      ""
    )}
  </>
);

VoiceMail.propTypes = {
  online: PropTypes.bool.isRequired,
  callableType: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default VoiceMail;
