import dayjs from "dayjs";

const CALL_DETAIL_TABS = [
  {
    name: "Recordings & Transcripts",
    key: "recording"
  },
  {
    name: "Call Disposition",
    key: "disposition"
  },
  {
    name: "About",
    key: "about"
  }
];

const ON_GOING_CALL_TABS = [
  {
    name: "Activity",
    key: "activity"
  },
  {
    name: "Transactions",
    key: "transactions"
  },
  {
    name: "Call History",
    key: "call-history"
  },
  {
    name: "About",
    key: "about"
  }
];

const callSentimentsObj = {
  happy: { label: "😊", sentiment_value: 1, sentiment: "Happy" },
  indifferent: {
    label: "😐",
    sentiment_value: 2,
    sentiment: "Indifferent"
  },
  unhappy: {
    label: "😞",
    sentiment_value: 3,
    sentiment: "Unhappy"
  }
};

const connectionStatusesObj = {
  connected: { label: "Connected", value: "connected" },
  is_not_connected: { label: "Not connected", value: "is_not_connected" }
};

const CALL_SENTIMENTS = Object.values(callSentimentsObj);

const CONNECTION_STATUS = Object.values(connectionStatusesObj);

const OTHER_VARIABLES = [
  {
    label: "Role",
    value: "role",
    isDisabled: false
  },
  {
    label: "Team Size",
    value: "team_size",
    isDisabled: false
  },
  {
    label: "Industry",
    value: "industry",
    isDisabled: false
  },
  {
    label: "Website",
    value: "website",
    isDisabled: false
  }
];

const outcomeTypesObj = {
  interested: { label: "Interested", value: "interested" },
  unreachable: { label: "Not reached", value: "unreachable" },
  uninterested: { label: "Not interested", value: "uninterested" }
};

const callbackTypesObj = {
  agent_scheduled_personal_callback: {
    label: "Personal",
    value: "agent_scheduled_personal_callback"
  }
};

const campaignCallbackTypesObj = {
  agent_scheduled_personal_campaign_callback: {
    label: "Personal",
    value: "agent_scheduled_personal_campaign_callback"
  },
  agent_scheduled_campaign_callback: {
    label: "Campaign",
    value: "agent_scheduled_campaign_callback"
  }
};

const CALLBACK_TYPES = Object.values(callbackTypesObj);

const OUTCOME_TYPES = Object.values(outcomeTypesObj);

const CAMPAIGN_CALLBACK_TYPES = Object.values(campaignCallbackTypesObj);

const callLogValues = (values) => {
  const obj = {};
  obj.add_to_dnc = values.add_to_dnc;
  obj.playbook_fields = values.playbook_fields;
  if (values.sentiment) obj.sentiment = values.sentiment.toLowerCase();
  obj.add_to_block_list = values.add_to_block_list;
  obj.call_disposition_id = values.disposition?.value;
  obj.call_purpose_ids = (values.purposes || []).map(({ value }) => value);
  obj.note = values.note || "";
  obj.connection = values.connection_status === "yes" ? "connected" : "is_not_connected";

  if (values.schedule_call_back) {
    obj.agent_callback = values.callback_type.value;
    if (values.callback_date?.[0]) obj.callback_at = dayjs(values.callback_date[0]).format("YYYY-MM-DD HH:mm");
  }
  return obj;
};

const validateCallLog = (values) => {
  const errors = {};
  if (!values.disposition) errors.disposition = "Required";
  if (!values.connection_status) errors.connection_status = "Required";
  if (values.schedule_call_back) {
    if (!values.callback_type) errors.callback_type = "Required";
    if (
      !values.callback_date &&
      values.callback_type?.value === callbackTypesObj.agent_scheduled_personal_callback.value
    )
      errors.callback_date = "Required";
  }
  return errors;
};

const callBarInitialValues = (currentCallData) => {
  const obj = {
    purposes: [],
    add_to_dnc: false,
    add_to_block_list: false,
    schedule_call_back: false,
    campaign_call: !!currentCallData.callCampaign
  };
  obj.callback_type = obj.campaign_call
    ? campaignCallbackTypesObj.agent_scheduled_personal_campaign_callback
    : callbackTypesObj.agent_scheduled_personal_callback;
  if (
    currentCallData.callCampaign?.attributes?.has_playbook &&
    currentCallData.callCampaign.attributes.playbook_fields?.length
  ) {
    obj.playbook_fields = [];
    currentCallData.callCampaign.attributes.playbook_fields.forEach((playbookField) => {
      if (playbookField.disabled) return;
      obj.playbook_fields.push({ ...playbookField });
    });
  }
  return obj;
};

export const formatAudioDuration = (duration) => {
  if (!duration) return 0.0;
  return `${Math.floor(duration / 60)}:${Math.round(duration % 60)}`;
};

export const connectionStatuses = {
  connected: "Connected",
  is_not_connected: "Not connected"
};

export const playbackSpeeds = ["0.25", "0.5", "0.75", "1.0", "1.25", "1.5", "1.75", "2.0"];

const nextCallData = (res) => {
  const data = {
    direction: "outbound",
    person: Object.values(res.person)[0],
    channel: Object.values(res.channel)[0],
    sequence: Object.values(res.sequence)[0],
    number: Object.values(res.number || {})[0],
    callCampaign: Object.values(res.call_campaign)[0],
    sequenceItem: Object.values(res.sequence_item)[0],
    campaignAudience: Object.values(res.campaign_audience)[0],
    verifiedNumber: Object.values(res.verified_number || {})[0]
  };
  data.phone_number = {
    ...(data.channel.attributes.data || {}),
    phone_number: data.channel.attributes.channel
  };
  return data;
};

export {
  nextCallData,
  callLogValues,
  OUTCOME_TYPES,
  CALLBACK_TYPES,
  validateCallLog,
  CALL_SENTIMENTS,
  OTHER_VARIABLES,
  outcomeTypesObj,
  callbackTypesObj,
  CALL_DETAIL_TABS,
  CONNECTION_STATUS,
  callSentimentsObj,
  ON_GOING_CALL_TABS,
  callBarInitialValues,
  campaignCallbackTypesObj,
  connectionStatusesObj,
  CAMPAIGN_CALLBACK_TYPES
};
