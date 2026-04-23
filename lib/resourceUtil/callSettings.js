import getModel from "../../config/modelMap";
import { getPolymorphicType } from "../object";

export const voiceTypeOptionsObject = {
  amy: { label: "Agent Voice 1 - Amy", value: "amy" },
  andrew: { label: "Agent Voice 2 - Andrew", value: "andrew" }
};

export const voiceTypeOptions = Object.values(voiceTypeOptionsObject);

// order matters
export const ivrSpeechFormatsObject = {
  upload: { label: "Upload Recorded File", value: "upload" },
  text_to_speech: { label: "Neural Text-to-Speech", value: "text_to_speech" }
};

export const ivrSpeechFormats = Object.values(ivrSpeechFormatsObject);

export const keypressActionsObject = {
  to_app: { label: "Accept call in-app", value: "to_app" },
  to_voicemail: { label: "Send to voicemail", value: "to_voicemail" },
  to_saved_message: {
    value: "to_saved_message",
    label: "Send to a recorded message"
  },
  textback: { label: "Send SMS (Textback)", value: "textback" },
  // to_external_number: {
  //   value: "to_external_number",
  //   label: "Forward to external number"
  // },
  to_member: { label: "Send to a team member", value: "to_member" },
  to_another_team: { label: "Send to another team", value: "to_another_team" },
  repeat: { label: "Repeat Message", value: "repeat" }
};

export const incomingCallActionsObject = {
  to_app: { label: "Accept call in-app", value: "to_app" },
  to_voicemail: { label: "Send to voicemail", value: "to_voicemail" },
  to_saved_message: {
    label: "Send to a recorded message",
    value: "to_saved_message"
  },
  textback: { label: "Send SMS (Textback)", value: "textback" },
  to_external_number: {
    label: "Forward to external number",
    value: "to_external_number"
  },
  to_member: { label: "Send to a team member", value: "to_member" },
  to_another_team: { label: "Send to another team", value: "to_another_team" },
  to_ivr_menu: { label: "Send to automated response", value: "to_ivr_menu" }
};

export const keypressActions = Object.values(keypressActionsObject);

export const digits = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  zero: 0
};

export const IN_APP_CALL_TYPES = [
  { value: "inbound", label: "Inbound" },
  { value: "outbound", label: "Outbound" }
];

export const ivrKeys = {};

Object.keys(digits).forEach((key) => {
  ivrKeys[key] = {
    digit: key,
    enabled: false,
    external_number: "",
    forward_team_id: "",
    textback_message: "",
    saved_message_text: "",
    forward_team_member_id: "",
    voicemail_greeting_text: "",
    textback_confirmation_text: "",
    saved_message_format: ivrSpeechFormats[0],
    saved_message_voice_type: voiceTypeOptions[0],
    voicemail_greeting_format: ivrSpeechFormats[0],
    textback_confirmation_format: ivrSpeechFormats[0],
    voicemail_greeting_voice_type: voiceTypeOptions[0],
    textback_confirmation_voice_type: voiceTypeOptions[0]
  };
});

export const isSendToApp = (values) => {
  const toApp = values.incoming_call_action === "to_app";
  return (
    toApp ||
    (values.incoming_call_action === "to_ivr_menu" &&
      !!Object.values(values.ivr_keys || {}).find((ivrKey) => ivrKey.action?.value === "to_app"))
  );
};

export const parseCallSettings = (data) => {
  const callSetting = Object.values(data.call_setting)[0];

  const { ivr_key_ids: ivrKeyIds } = callSetting.attributes;
  if (ivrKeyIds.length) {
    callSetting.ivr_keys = {};
    ivrKeyIds.forEach((ivrKeyId) => {
      const ivrKey = data.ivr_key[ivrKeyId];
      const { forwardable_id: forwardableId, forwardable_type: forwardableType } = ivrKey.attributes;
      if (forwardableId) {
        const type = getPolymorphicType(forwardableType, false);
        if (type === "member") {
          ivrKey.forward_org_member = data.member[forwardableId];
        }
        if (type === "team") {
          ivrKey.forward_team = data.team[forwardableId];
        }
      }
      callSetting.ivr_keys[ivrKeyId] = ivrKey;
    });
  }
  const { forwardable_id: forwardableId, forwardable_type: forwardableType } = callSetting.attributes;
  if (forwardableId) {
    const type = getPolymorphicType(forwardableType, false);
    if (type === "member") {
      callSetting.forward_org_member = data.member[forwardableId];
    }
    if (type === "team") {
      callSetting.forward_team = data.team[forwardableId];
    }
  }
};

const isSendToIvrMenu = (values) => {
  return (
    values.incoming_call_action === "to_ivr_menu" ||
    (values.incoming_call_action === "to_app" && values.incoming_call_fallback_action === "to_ivr_menu")
  );
};

export const isSendToExternalNumber = (values) => {
  let toExternalNumber = values.incoming_call_action === "to_external_number";
  toExternalNumber =
    toExternalNumber ||
    (values.incoming_call_action === "to_app" && values.incoming_call_fallback_action === "to_external_number");
  return (
    toExternalNumber ||
    (isSendToIvrMenu(values) &&
      !!Object.values(values.ivr_keys || {}).find((ivrKey) => ivrKey.action?.value === "to_external_number"))
  );
};

export const isSendToVoicemail = (values) => {
  let toVoicemail = values.incoming_call_action === "to_voicemail";
  toVoicemail =
    toVoicemail ||
    (values.incoming_call_action === "to_app" && values.incoming_call_fallback_action === "to_voicemail");
  return (
    toVoicemail ||
    (isSendToIvrMenu(values) &&
      !!Object.values(values.ivr_keys || {}).find((ivrKey) => ivrKey.action?.value === "to_voicemail"))
  );
};

export const defaultFiles = {
  call_hold_message: {
    value: "default",
    fileName: "call-hold.wav",
    label: "Default call hold message"
  },
  call_waiting_message: {
    value: "default",
    fileName: "call-waiting.wav",
    label: "Default call waiting music"
  },
  voicemail_greeting: {
    value: "default",
    fileName: "voicemail-greeting.mp3",
    label: "Default voicemail greeting"
  },
  call_waiting_greeting: {
    value: "default",
    fileName: "waiting-greeting.mp3",
    label: "Default waiting message"
  },
  callback_confirmation: {
    value: "default",
    fileName: "callback-confirmation.mp3",
    label: "Default callback confirmation"
  },
  call_record_notification: {
    value: "default",
    label: "Default recording notification",
    fileName: "call-record-notification.mp3"
  }
};

export const speechFieldDescriptions = {
  saved_message: "Sved message",
  ivr_initial_greeting: "IVR greeting",
  welcome_greeting: "Welcome greeting",
  call_hold_message: "Call hold message",
  voicemail_greeting: "Voicemail greeting",
  call_waiting_message: "Call waiting music",
  call_waiting_greeting: "Call waiting message",
  callback_confirmation: "Callback confirmation",
  textback_confirmation: "Text-back confirmation",
  call_record_notification: "Call record notification"
};

export const callSettingsInitialValues = (callSettings) => {
  const { ivr_keys, attributes, forward_team, forward_org_member } = callSettings;
  const initialValues = { ...attributes };
  if (forward_team) {
    initialValues.forward_team_id = {
      value: forward_team.id,
      label: forward_team.attributes.name
    };
  }
  if (forward_org_member) {
    initialValues.forward_org_member_id = {
      value: forward_org_member.id,
      label: forward_org_member.attributes.name
    };
  }
  initialValues.textback_confirmation_format =
    ivrSpeechFormatsObject[attributes.textback_confirmation_format] || ivrSpeechFormats[0];
  initialValues.textback_confirmation_voice_type =
    voiceTypeOptionsObject[attributes.textback_confirmation_voice_type] || voiceTypeOptions[0];
  initialValues.callback_confirmation_format =
    ivrSpeechFormatsObject[attributes.callback_confirmation_format] || defaultFiles.callback_confirmation;
  initialValues.callback_confirmation_voice_type =
    voiceTypeOptionsObject[attributes.callback_confirmation_voice_type] || voiceTypeOptions[0];
  initialValues.saved_message_format = ivrSpeechFormatsObject[attributes.saved_message_format] || ivrSpeechFormats[0];
  initialValues.saved_message_voice_type =
    voiceTypeOptionsObject[attributes.saved_message_voice_type] || voiceTypeOptions[0];
  initialValues.voicemail_greeting_format =
    ivrSpeechFormatsObject[attributes.voicemail_greeting_format] || defaultFiles.voicemail_greeting;
  initialValues.voicemail_greeting_voice_type =
    voiceTypeOptionsObject[attributes.voicemail_greeting_voice_type] || voiceTypeOptions[0];
  initialValues.ivr_initial_greeting_format =
    ivrSpeechFormatsObject[attributes.ivr_initial_greeting_format] || ivrSpeechFormats[0];
  initialValues.ivr_initial_greeting_voice_type =
    voiceTypeOptionsObject[attributes.ivr_initial_greeting_voice_type] || voiceTypeOptions[0];
  initialValues.transcribe_call = attributes.transcribe_call ? "Yes" : "No";
  initialValues.call_record_notification_format =
    ivrSpeechFormatsObject[attributes.call_record_notification_format] || defaultFiles.call_record_notification;
  initialValues.call_record_notification_voice_type =
    voiceTypeOptionsObject[attributes.call_record_notification_voice_type] || voiceTypeOptions[0];
  initialValues.enable_waiting_time_limit = attributes.enable_waiting_time_limit;
  initialValues.enable_queue_callback = attributes.enable_queue_callback;
  initialValues.enable_queue_to_voicemail = attributes.enable_queue_to_voicemail;
  initialValues.call_waiting_greeting_format =
    ivrSpeechFormatsObject[attributes.call_waiting_greeting_format] || defaultFiles.call_waiting_greeting;
  initialValues.call_waiting_greeting_voice_type =
    voiceTypeOptionsObject[attributes.call_waiting_greeting_voice_type] || voiceTypeOptions[0];
  initialValues.call_waiting_message_format =
    ivrSpeechFormatsObject[attributes.call_waiting_message_format] || defaultFiles.call_waiting_message;
  initialValues.call_waiting_message_voice_type =
    voiceTypeOptionsObject[attributes.call_waiting_message_voice_type] || voiceTypeOptions[0];
  initialValues.call_hold_message_format =
    ivrSpeechFormatsObject[attributes.call_hold_message_format] || defaultFiles.call_hold_message;
  initialValues.call_hold_message_voice_type =
    voiceTypeOptionsObject[attributes.call_hold_message_voice_type] || voiceTypeOptions[0];
  initialValues.welcome_greeting_format =
    ivrSpeechFormatsObject[attributes.welcome_greeting_format] || ivrSpeechFormats[0];
  initialValues.welcome_greeting_voice_type =
    voiceTypeOptionsObject[attributes.welcome_greeting_voice_type] || voiceTypeOptions[0];
  initialValues.enable_acw_time_override = attributes.enable_acw_time_override ? "Yes" : "No";
  if (ivr_keys) {
    initialValues.ivr_keys = {};
    Object.keys(ivr_keys).forEach((key) => {
      const value = ivr_keys[key];
      const ivr_key = { ...value.attributes, id: key };
      if (value.forward_team) {
        ivr_key.forward_team_id = {
          value: value.forward_team.id,
          label: value.forward_team.attributes.name
        };
      }
      if (value.forward_org_member) {
        ivr_key.forward_org_member_id = {
          value: value.forward_org_member.id,
          label: value.forward_org_member.attributes.name
        };
      }
      ivr_key.textback_confirmation_format =
        ivrSpeechFormatsObject[value.attributes.textback_confirmation_format] || ivrSpeechFormats[0];
      ivr_key.textback_confirmation_voice_type =
        voiceTypeOptionsObject[value.attributes.textback_confirmation_voice_type] || voiceTypeOptions[0];
      ivr_key.voicemail_greeting_format =
        ivrSpeechFormatsObject[value.attributes.voicemail_greeting_format] || ivrSpeechFormats[0];
      ivr_key.voicemail_greeting_voice_type =
        voiceTypeOptionsObject[value.attributes.voicemail_greeting_voice_type] || voiceTypeOptions[0];
      ivr_key.saved_message_format =
        ivrSpeechFormatsObject[value.attributes.saved_message_format] || ivrSpeechFormats[0];
      ivr_key.saved_message_voice_type =
        voiceTypeOptionsObject[value.attributes.saved_message_voice_type] || voiceTypeOptions[0];
      ivr_key.action = keypressActions.find((option) => option.value === (value.attributes.action || ""));
      initialValues.ivr_keys[value.attributes.digit] = ivr_key;
    });
  } else {
    initialValues.ivr_keys = { ...ivrKeys };
  }
  return initialValues;
};

export const callSettingsFinalValues = (values) => {
  const finalValues = {
    failover_number: values.failover_number,
    enable_queue_callback: values.enable_queue_callback,
    enable_waiting_time_limit: values.enable_waiting_time_limit,
    enable_queue_to_voicemail: values.enable_queue_to_voicemail
  };
  if (values.welcome_greeting) {
    finalValues.welcome_greeting = values.welcome_greeting;
    finalValues.welcome_greeting_format = values.welcome_greeting_format.value;
    if (finalValues.welcome_greeting_format === "text_to_speech") {
      finalValues.welcome_greeting_voice_type = values.welcome_greeting_voice_type.value;
      finalValues.welcome_greeting_text = values.welcome_greeting_text;
    }
  }
  finalValues.incoming_call_action = values.incoming_call_action;
  if (finalValues.incoming_call_action === "to_app") {
    finalValues.incoming_call_fallback_action = values.incoming_call_fallback_action;
  }
  finalValues.route_mode = values.route_mode;
  finalValues.waiting_time_limit = values.waiting_time_limit;
  finalValues.max_queue_size = values.max_queue_size;
  if (finalValues.enable_queue_callback) {
    finalValues.queue_callback_key = values.queue_callback_key;
  }
  if (finalValues.enable_queue_to_voicemail) {
    finalValues.queue_to_voicemail_key = values.queue_to_voicemail_key;
  }
  finalValues.allow_queuing_when_no_member_is_available = values.allow_queuing_when_no_member_is_available;
  finalValues.preserve_queued_calls_after_closing_hours = values.preserve_queued_calls_after_closing_hours;
  finalValues.notify_caller_of_queue_position = values.notify_caller_of_queue_position;
  if (finalValues.enable_queue_callback) {
    finalValues.callback_confirmation = values.callback_confirmation;
    finalValues.callback_confirmation_format = values.callback_confirmation_format.value;
    if (finalValues.callback_confirmation_format === "text_to_speech") {
      finalValues.callback_confirmation_voice_type = values.callback_confirmation_voice_type.value;
      finalValues.callback_confirmation_text = values.callback_confirmation_text;
    }
  }
  finalValues.call_hold_message = values.call_hold_message;
  finalValues.call_hold_message_format = values.call_hold_message_format.value;
  if (finalValues.call_hold_message_format === "text_to_speech") {
    finalValues.call_hold_message_voice_type = values.call_hold_message_voice_type.value;
    finalValues.call_hold_message_text = values.call_hold_message_text;
  }
  finalValues.call_waiting_greeting = values.call_waiting_greeting;
  finalValues.call_waiting_greeting_format = values.call_waiting_greeting_format.value;
  if (finalValues.call_waiting_greeting_format === "text_to_speech") {
    finalValues.call_waiting_greeting_voice_type = values.call_waiting_greeting_voice_type.value;
    finalValues.call_waiting_greeting_text = values.call_waiting_greeting_text;
  }
  finalValues.call_waiting_message = values.call_waiting_message;
  finalValues.call_waiting_message_format = values.call_waiting_message_format.value;
  if (finalValues.call_waiting_message_format === "text_to_speech") {
    finalValues.call_waiting_message_voice_type = values.call_waiting_message_voice_type.value;
    finalValues.call_waiting_message_text = values.call_waiting_message_text;
  }
  finalValues.ring_duration = values.ring_duration;
  finalValues.allow_transfer_outside_organization = values.allow_transfer_outside_organization;
  finalValues.acw_time = values.acw_time || null;
  finalValues.enable_acw_time_override = values.enable_acw_time_override === "Yes";
  if (finalValues.enable_acw_time_override) {
    finalValues.max_acw_override_time = values.max_acw_override_time || null;
  }
  finalValues.allow_transfer_outside_organization = values.allow_transfer_outside_organization;
  finalValues.allow_transfer_to_international_numbers = values.allow_transfer_to_international_numbers;
  finalValues.allow_dial_international_numbers = values.allow_dial_international_numbers;
  finalValues.notify_members_of_admin_presence = values.notify_members_of_admin_presence;
  if (finalValues.route_mode === "simultaneous") {
    finalValues.short_abandoned_threshold = values.short_abandoned_threshold;
  }
  finalValues.answer_inbound_calls_within = values.answer_inbound_calls_within;
  finalValues.service_level_minimum = values.service_level_minimum;
  finalValues.enable_sla = values.enable_sla;
  if (finalValues.enable_sla) {
    finalValues.send_sla_to = values.send_sla_to;
    if (finalValues.send_sla_to === "specific_members") {
      finalValues.sla_recipient_members = values.sla_recipient_members;
    }
    finalValues.enable_email_sla = values.enable_email_sla;
    finalValues.enable_sms_sla = values.enable_sms_sla;
    finalValues.enable_in_app_sla = values.enable_in_app_sla;
  }
  finalValues.enable_off_duty_alert = values.enable_off_duty_alert;
  if (finalValues.enable_off_duty_alert) {
    finalValues.send_off_duty_alert_to = values.send_off_duty_alert_to;
    if (finalValues.send_off_duty_alert_to === "specific_members") {
      finalValues.off_duty_alert_recipient_members = values.off_duty_alert_recipient_members;
    }
    finalValues.enable_email_off_duty_alert = values.enable_email_off_duty_alert;
    finalValues.enable_sms_off_duty_alert = values.enable_sms_off_duty_alert;
    finalValues.enable_in_app_off_duty_alert = values.enable_in_app_off_duty_alert;
  }
  finalValues.queue_size_alert_threshold = values.queue_size_alert_threshold;
  finalValues.enable_queue_size_alert = values.enable_queue_size_alert;
  if (finalValues.enable_queue_size_alert) {
    finalValues.send_queue_size_alert_to = values.send_queue_size_alert_to;
    if (finalValues.send_queue_size_alert_to === "specific_members") {
      finalValues.queue_size_alert_recipient_members = values.queue_size_alert_recipient_members;
    }
    finalValues.enable_email_queue_size_alert = values.enable_email_queue_size_alert;
    finalValues.enable_sms_queue_size_alert = values.enable_sms_queue_size_alert;
    finalValues.enable_in_app_queue_size_alert = values.enable_in_app_queue_size_alert;
  }
  finalValues.wait_time_alert_threshold = values.wait_time_alert_threshold;
  finalValues.wait_time_alert_threshold = values.wait_time_alert_threshold;
  finalValues.enable_wait_time_alert = values.enable_wait_time_alert;
  if (finalValues.enable_wait_time_alert) {
    finalValues.send_wait_time_alert_to = values.send_wait_time_alert_to;
    if (finalValues.send_wait_time_alert_to === "specific_members") {
      finalValues.waiting_time_alert_recipient_members = values.waiting_time_alert_recipient_members;
    }
    finalValues.enable_email_wait_time_alert = values.enable_email_wait_time_alert;
    finalValues.enable_sms_wait_time_alert = values.enable_sms_wait_time_alert;
    finalValues.enable_in_app_wait_time_alert = values.enable_in_app_wait_time_alert;
  }
  finalValues.record_call = values.record_call;
  if (finalValues.record_call) {
    finalValues.transcribe_call = values.transcribe_call === "Yes";
    finalValues.notify_caller_of_recording = values.notify_caller_of_recording;
    if (finalValues.notify_caller_of_recording) {
      finalValues.call_record_notification = values.call_record_notification;
      finalValues.call_record_notification_format = values.call_record_notification_format.value;
      if (finalValues.call_record_notification_format === "text_to_speech") {
        finalValues.call_record_notification_voice_type = values.call_record_notification_voice_type.value;
        finalValues.call_record_notification_text = values.call_record_notification_text;
      }
    }
  }
  finalValues.voicemail_greeting = values.voicemail_greeting;
  finalValues.voicemail_greeting_format = values.voicemail_greeting_format.value;
  if (finalValues.voicemail_greeting_format === "text_to_speech") {
    finalValues.voicemail_greeting_voice_type = values.voicemail_greeting_voice_type.value;
    finalValues.voicemail_greeting_text = values.voicemail_greeting_text;
  }
  finalValues.enable_email_notifications_for_voicemail = values.enable_email_notifications_for_voicemail;
  if (finalValues.enable_email_notifications_for_voicemail) {
    finalValues.voicemail_notification_emails = values.voicemail_notification_emails;
  }
  if (
    finalValues.incoming_call_action === "to_external_number" ||
    finalValues.incoming_call_fallback_action === "to_external_number"
  ) {
    finalValues.external_number = values.external_number;
  }
  if (
    finalValues.incoming_call_action === "to_another_team" ||
    finalValues.incoming_call_fallback_action === "to_another_team"
  ) {
    finalValues.forwardable_id = values.forward_team_id.value;
    finalValues.forwardable_type = getModel("team");
  }
  if (finalValues.incoming_call_action === "to_member" || finalValues.incoming_call_fallback_action === "to_member") {
    finalValues.forwardable_id = values.forward_org_member_id.value;
    finalValues.forwardable_type = getModel("member");
  }
  if (
    finalValues.incoming_call_action === "to_saved_message" ||
    finalValues.incoming_call_fallback_action === "to_saved_message"
  ) {
    finalValues.saved_message = values.saved_message;
    finalValues.saved_message_format = values.saved_message_format.value;
    if (finalValues.saved_message_format === "text_to_speech") {
      finalValues.saved_message_voice_type = values.saved_message_voice_type.value;
      finalValues.saved_message_text = values.saved_message_text;
    }
  }
  if (finalValues.incoming_call_action === "textback" || finalValues.incoming_call_fallback_action === "textback") {
    finalValues.textback_confirmation = values.textback_confirmation;
    finalValues.textback_confirmation_format = values.textback_confirmation_format.value;
    if (finalValues.textback_confirmation_format === "text_to_speech") {
      finalValues.textback_confirmation_voice_type = values.textback_confirmation_voice_type.value;
      finalValues.textback_confirmation_text = values.textback_confirmation_text;
    }
    finalValues.textback_message = values.textback_message;
  }
  if (
    finalValues.incoming_call_action === "to_ivr_menu" ||
    finalValues.incoming_call_fallback_action === "to_ivr_menu"
  ) {
    finalValues.ivr_initial_greeting = values.ivr_initial_greeting;
    finalValues.ivr_initial_greeting_format = values.ivr_initial_greeting_format.value;
    if (finalValues.ivr_initial_greeting_format === "text_to_speech") {
      finalValues.ivr_initial_greeting_voice_type = values.ivr_initial_greeting_voice_type.value;
      finalValues.ivr_initial_greeting_text = values.ivr_initial_greeting_text;
    }
    if (values.ivr_keys) {
      finalValues.ivr_keys_attributes = Object.values(values.ivr_keys).map((ivrKey) => {
        const obj = {
          id: ivrKey.id,
          digit: digits[ivrKey.digit],
          action: ivrKey.action?.value,
          enabled: ivrKey.enabled
        };
        if (obj.action === "to_external_number") {
          obj.external_number = ivrKey.external_number;
        }
        if (obj.action === "to_saved_message") {
          obj.saved_message = ivrKey.saved_message;
          obj.saved_message_format = ivrKey.saved_message_format.value;
          if (obj.saved_message_format === "text_to_speech") {
            obj.saved_message_voice_type = ivrKey.saved_message_voice_type.value;
            obj.saved_message_text = ivrKey.saved_message_text;
          }
        }
        if (obj.action === "textback") {
          obj.textback_confirmation = ivrKey.textback_confirmation;
          obj.textback_confirmation_format = ivrKey.textback_confirmation_format.value;
          if (obj.textback_confirmation_format === "text_to_speech") {
            obj.textback_confirmation_voice_type = ivrKey.textback_confirmation_voice_type.value;
            obj.textback_confirmation_text = ivrKey.textback_confirmation_text;
          }
          obj.textback_message = ivrKey.textback_message;
        }
        if (obj.action === "to_member") {
          obj.forwardable_id = ivrKey.forward_org_member_id.value;
          obj.forwardable_type = getModel("member");
        }
        if (obj.action === "to_another_team") {
          obj.forwardable_id = ivrKey.forward_team_id.value;
          obj.forwardable_type = getModel("team");
        }
        return obj;
      });
    }
  }
  return finalValues;
};

export const callSettingsFields = {
  id: { team: true, member: true },
  period: { team: true, member: true },
  ivr_keys: { team: true, member: true },
  acw_time: { team: true, member: true },
  failover_number: { organization: true },
  enable_sla: { team: true, member: true },
  route_mode: { team: true, member: true },
  send_sla_to: { team: true, member: true },
  record_call: { team: true, member: true },
  ring_duration: { team: true, member: true },
  enable_sms_sla: { team: true, member: true },
  max_queue_size: { team: true, member: true },
  forward_team_id: { team: true, member: true },
  external_number: { team: true, member: true },
  transcribe_call: { team: true, member: true },
  enable_email_sla: { team: true, member: true },
  textback_message: { team: true, member: true },
  enable_in_app_sla: { team: true, member: true },
  call_hold_message: { team: true, member: true },
  saved_message_url: { team: true, member: true },
  saved_message_text: { team: true, member: true },
  waiting_time_limit: { team: true, member: true },
  queue_callback_key: { team: true, member: true },
  voicemail_greeting: { team: true, member: true },
  incoming_call_action: { team: true, member: true },
  saved_message_format: { team: true, member: true },
  call_waiting_message: { team: true, member: true },
  welcome_greeting_url: { team: true, member: true },
  call_waiting_greeting: { team: true, member: true },
  forward_org_member_id: { team: true, member: true },
  sla_recipient_members: { team: true, member: true },
  enable_off_duty_alert: { team: true, member: true },
  callback_confirmation: { team: true, member: true },
  enable_queue_callback: { team: true, member: true },
  max_acw_override_time: { team: true, member: true },
  welcome_greeting_text: { team: true, member: true },
  call_hold_message_url: { team: true, member: true },
  service_level_minimum: { team: true, member: true },
  queue_to_voicemail_key: { team: true, member: true },
  call_hold_message_text: { team: true, member: true },
  enable_wait_time_alert: { team: true, member: true },
  send_off_duty_alert_to: { team: true, member: true },
  voicemail_greeting_url: { team: true, member: true },
  voicemail_greeting_text: { team: true, member: true },
  enable_queue_size_alert: { team: true, member: true },
  send_wait_time_alert_to: { team: true, member: true },
  welcome_greeting_format: { team: true, member: true },
  call_hold_message_format: { team: true, member: true },
  saved_message_voice_type: { team: true, member: true },
  call_waiting_message_url: { team: true, member: true },
  enable_acw_time_override: { team: true, member: true },
  send_queue_size_alert_to: { team: true, member: true },
  ivr_initial_greeting_url: { team: true, member: true },
  voicemail_greeting_format: { team: true, member: true },
  short_abandoned_threshold: { team: true, member: true },
  ivr_initial_greeting_text: { team: true, member: true },
  enable_queue_to_voicemail: { team: true, member: true },
  call_waiting_message_text: { team: true, member: true },
  call_waiting_greeting_url: { team: true, member: true },
  enable_sms_off_duty_alert: { team: true, member: true },
  wait_time_alert_threshold: { team: true, member: true },
  callback_confirmation_url: { team: true, member: true },
  textback_confirmation_url: { team: true, member: true },
  queue_size_alert_threshold: { team: true, member: true },
  enable_sms_wait_time_alert: { team: true, member: true },
  notify_caller_of_recording: { team: true, member: true },
  textback_confirmation_text: { team: true, member: true },
  call_waiting_greeting_text: { team: true, member: true },
  callback_confirmation_text: { team: true, member: true },
  enable_sms_queue_size_alert: { team: true, member: true },
  enable_email_off_duty_alert: { team: true, member: true },
  answer_inbound_calls_within: { team: true, member: true },
  welcome_greeting_voice_type: { team: true, member: true },
  call_waiting_message_format: { team: true, member: true },
  ivr_initial_greeting_format: { team: true, member: true },
  callback_confirmation_format: { team: true, member: true },
  textback_confirmation_format: { team: true, member: true },
  call_waiting_greeting_format: { team: true, member: true },
  call_hold_message_voice_type: { team: true, member: true },
  enable_in_app_off_duty_alert: { team: true, member: true },
  enable_email_wait_time_alert: { team: true, member: true },
  call_record_notification_url: { team: true, member: true },
  voicemail_greeting_voice_type: { team: true, member: true },
  incoming_call_fallback_action: { team: true, member: true },
  call_record_notification_text: { team: true, member: true },
  enable_email_queue_size_alert: { team: true, member: true },
  enable_in_app_wait_time_alert: { team: true, member: true },
  voicemail_notification_emails: { team: true, member: true },
  enable_in_app_queue_size_alert: { team: true, member: true },
  ivr_initial_greeting_voice_type: { team: true, member: true },
  call_record_notification_format: { team: true, member: true },
  notify_caller_of_queue_position: { team: true, member: true },
  call_waiting_message_voice_type: { team: true, member: true },
  off_duty_alert_recipient_members: { team: true, member: true },
  textback_confirmation_voice_type: { team: true, member: true },
  allow_dial_international_numbers: { team: true, member: true },
  call_waiting_greeting_voice_type: { team: true, member: true },
  callback_confirmation_voice_type: { team: true, member: true },
  notify_members_of_admin_presence: { team: true, member: true },
  queue_size_alert_recipient_members: { team: true, member: true },
  call_record_notification_voice_type: { team: true, member: true },
  allow_transfer_outside_organization: { team: true, member: true },
  waiting_time_alert_recipient_members: { team: true, member: true },
  allow_transfer_to_international_numbers: { team: true, member: true },
  enable_email_notifications_for_voicemail: { team: true, member: true },
  preserve_queued_calls_after_closing_hours: { team: true, member: true },
  allow_queuing_when_no_member_is_available: { team: true, member: true }
};
