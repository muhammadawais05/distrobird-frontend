import { percentageOf } from "../number";
import { fieldTypeOptionObject } from "./products";
import { secondsToDaysAndHours } from "../dateUtil";
import { timeZonesObject } from "../../config/timeZones";
import { parseOfficeHours, extractOfficeHourAttributes } from "./officeHours";

const sequenceStatusMap = {
  draft: { label: "Draft", className: "draft" },
  active: { label: "Active", className: "active" },
  disabled: { label: "Disabled", className: "disabled" },
  scheduled: { label: "Scheduled", className: "scheduled" },
  running: { label: "In progress", className: "in-progress" }
};

export const sequenceStatus = ({ attributes: { status, start_at: startAt } }) => {
  if (status === "draft" && startAt) {
    return sequenceStatusMap.scheduled;
  }
  return sequenceStatusMap[status];
};

export const dailyStartOptions = [
  { label: "Unlimited", value: "unlimited" },
  { label: "Per day", value: "day" }
];

export const routingOptions = [
  {
    value: "fcfs",
    label: "First come, first served",
    toolTip: "The messages are routed based on agent or teammate availability"
  },
  {
    label: "Split evenly",
    value: "split_evenly",
    toolTip: "This option allows you to evenly split your audience between the team members working on this campaign"
  }
];

export const startPeriodOptions = [
  { label: "Immediately", value: "immediately" },
  { label: "Custom date", value: "custom" }
];

const campaignPeriodUnits = {
  minutes: {
    value: "minutes",
    label: "Minute(s)"
  },
  hours: { label: "Hour(s)", value: "hours" },
  days: { label: "Day(s)", value: "days" }
};

export const campaignPeriodUnitOptions = Object.values(campaignPeriodUnits);

export const callingModeOptionsObj = {
  auto: { value: "auto", label: "Automated" },
  manual: { value: "manual", label: "Manual (Preview dialing - Reps trigger the next call on the list)" }
};

export const callingModeOptions = Object.values(callingModeOptionsObj);

export const autoCallingModeOptions = [
  {
    value: "power_dialing",
    label: "Power dialing",
    toolTip:
      "Automatically trigger the next call on the list. This removes the wait time between calls to improve productivity."
  },
  {
    disabled: true,
    value: "predictive_dialing",
    label: "Predictive dialing (Coming soon)",
    toolTip:
      "Automatically trigger the next call on the list, and also eliminate ring times, voicemails or busy tones. Reps are only connected to answered calls for optimum productivity."
  }
];

export const textingModeOptions = [
  {
    value: "manual",
    label: "Manual texting",
    toolTip: (
      <>
        This mode evenly distributes the SMS tasks between the assigned Reps. Each Rep. will be required to manually
        click the “Send” button in succession to deliver the messages to your audience. See{" "}
        <a href="">US TCPA guidelines.</a>
      </>
    )
  },
  {
    value: "auto",
    label: "Automated texting",
    toolTip: "Use this mode to automate bulk messaging to your audience"
  }
];

export const emailingModeOptions = [
  {
    value: "manual",
    label: "Manual Emailing"
  },
  {
    value: "auto",
    label: "Automated Emailing",
    toolTip: "Use this mode to automate bulk emailing to your audience."
  }
];

export const windowOptions = [
  { label: "Any day at any time", value: "twenty_four_seven" },
  { label: "Custom day and time", value: "specific_hours" }
];

export const emailTypeOptions = [
  { label: "Follow up to previous email", value: "follow_up" },
  { label: "New thread", value: "new_thread" }
];

export const signatureTypeOptions = [
  { label: "Use each members signature", value: "member_signature" },
  { label: "Create new signature", value: "new_signature" }
];

export const campaignExtraValues = (values, campaign) => {
  const campaignData = {
    id: campaign.id,
    acw_time: values.acw_time,
    routing_mode: values.routing_mode,
    override_acw: values.override_acw,
    has_playbook: values.has_playbook,
    max_contact_days: values.max_contact_days,
    last_contact_owner: values.last_contact_owner,
    custom_form_fields: values.custom_form_fields || [],
    max_acw_override_time: values.max_acw_override_time,
    max_number_of_contacts_to_prospect: values.max_number_of_contacts_to_prospect
  };

  if (values.template_id) {
    campaignData.template_id = values.template_id;
    campaignData.script = "";
  } else {
    campaignData.template_id = null;
    campaignData.script = values.froala;
  }

  return campaignData;
};

export const campaignExtraInitialValues = (campaign) => {
  const initialValues = {
    acw_time: campaign.attributes.acw_time,
    has_playbook: campaign.attributes.has_playbook,
    override_acw: campaign.attributes.override_acw,
    max_contact_days: campaign.attributes.max_contact_days,
    last_contact_owner: campaign.attributes.last_contact_owner,
    last_contact_caller_id: campaign.attributes.last_contact_caller_id,
    max_acw_override_time: campaign.attributes.max_acw_override_time,
    routing_mode: campaign.attributes.routing_mode || "round_robin",
    custom_form_fields: campaign.attributes.custom_form_fields || [],
    max_number_of_contacts_to_prospect: campaign.attributes.max_number_of_contacts_to_prospect
  };

  return initialValues;
};

export const startSequenceInitialValues = (sequence) => {
  const obj = {
    start_period: sequence.attributes.start_period,
    timezone: timeZonesObject[sequence.attributes.timezone]
  };
  if (sequence.attributes.start_period === "custom") obj.start_at = sequence.attributes.start_at;
  return obj;
};

export const callDetailsValues = (values, campaign, sequence) => {
  const campaignData = {
    title: values.title,
    window: values.window,
    run_mode: values.run_mode.value,
    timezone: values.timezone.value,
    exit_on_response: values.exit_on_response,
    daily_start_period: values.daily_start_period,
    // hide_inbound_calls_from_reps: values.hide_inbound_calls_from_reps,
    call_disposition_ids: values.call_disposition_ids.map(({ value }) => value)
  };

  if (campaign) {
    campaignData.id = campaign.id;
  } else {
    campaignData.sequence_id = sequence.id;
  }

  if (campaignData.window === "specific_hours") {
    campaignData.office_hours_attributes = extractOfficeHourAttributes(values);
  }

  if (campaignData.daily_start_period === "day") campaignData.daily_start_count = values.daily_start_count;

  if (campaignData.run_mode === "auto") {
    campaignData.auto_dial_mode = values.auto_dial_mode;
  }

  if (campaignData.exit_on_response) {
    campaignData.exit_call_disposition_ids = values.exit_call_disposition_ids.map(({ value }) => value);
  }

  campaignData.delay = (values.delay_days || 0) * 86400 + (values.delay_hours || 0) * 3600 || null;

  return campaignData;
};

export const smsOrEmailDetailsValues = (values, campaign, sequence) => {
  const campaignData = {
    title: values.title,
    window: values.window,
    run_mode: values.run_mode,
    timezone: values.timezone.value,
    exit_on_response: values.exit_on_response,
    attribution_time: values.attribution_time,
    daily_start_period: values.daily_start_period
  };

  campaignData.delay = (values.delay_days || 0) * 86400 + (values.delay_hours || 0) * 3600 || null;

  if (campaign) {
    campaignData.id = campaign.id;
  } else {
    campaignData.sequence_id = sequence.id;
  }

  if (campaignData.daily_start_period === "day") campaignData.daily_start_count = values.daily_start_count;

  if (campaignData.window === "specific_hours") {
    campaignData.office_hours_attributes = extractOfficeHourAttributes(values);
  }

  if (values.attribution_time) {
    campaignData.attribution_period = values.attribution_period.value;
  }

  return campaignData;
};

export const callDetailsInitialValues = (auth, campaign, sequenceItem, officeHours) => {
  const initialValues = {};

  if (campaign) {
    initialValues.exit_on_response = sequenceItem.attributes.exit_on_response;
    initialValues.timezone = timeZonesObject[sequenceItem.attributes.timezone];
    // initialValues.hide_inbound_calls_from_reps = campaign.attributes.hide_inbound_calls_from_reps;
    initialValues.run_mode = callingModeOptionsObj[campaign.attributes.run_mode];
    initialValues.title = sequenceItem.attributes.title;
    initialValues.window = sequenceItem.attributes.window;
    initialValues.auto_dial_mode = campaign.attributes.auto_dial_mode;
    initialValues.daily_start_count = campaign.attributes.daily_start_count;
    initialValues.daily_start_period = campaign.attributes.daily_start_period;
    if (campaign.attributes.delay) {
      const { days, hours } = secondsToDaysAndHours(campaign.attributes.delay);
      initialValues.delay_days = days;
      initialValues.delay_hours = hours;
    }
  } else {
    initialValues.delay_days = 3;
    initialValues.delay_hours = 0;
    initialValues.exit_on_response = true;
    initialValues.window = "twenty_four_seven";
    initialValues.daily_start_period = "unlimited";
    // initialValues.hide_inbound_calls_from_reps = false;
    initialValues.run_mode = callingModeOptionsObj.manual;
    initialValues.timezone = timeZonesObject[auth.member.attributes.timezone];
  }

  return { ...initialValues, ...parseOfficeHours(officeHours) };
};

export const smsOrEmailDetailsInitialValues = (auth, campaign, sequenceItem, officeHours) => {
  const initialValues = {};

  if (campaign) {
    initialValues.exit_on_response = sequenceItem.attributes.exit_on_response;
    initialValues.attribution_period = campaignPeriodUnits[campaign.attributes.attribution_period];
    initialValues.attribution_time = campaign.attributes.attribution_time;
    initialValues.timezone = timeZonesObject[sequenceItem.attributes.timezone];
    initialValues.title = sequenceItem.attributes.title;
    initialValues.run_mode = campaign.attributes.run_mode;
    initialValues.window = sequenceItem.attributes.window;
    initialValues.daily_start_count = campaign.attributes.daily_start_count;
    initialValues.daily_start_period = campaign.attributes.daily_start_period;
    if (campaign.attributes.delay) {
      const { days, hours } = secondsToDaysAndHours(campaign.attributes.delay);
      initialValues.delay_days = days;
      initialValues.delay_hours = hours;
    }
  } else {
    initialValues.delay_days = 3;
    initialValues.delay_hours = 0;
    initialValues.run_mode = "auto";
    initialValues.attribution_time = 1;
    initialValues.exit_on_response = true;
    initialValues.window = "twenty_four_seven";
    initialValues.daily_start_period = "unlimited";
    initialValues.attribution_period = campaignPeriodUnits.days;
    initialValues.timezone = timeZonesObject[auth.member.attributes.timezone];
  }

  return { ...initialValues, ...parseOfficeHours(officeHours) };
};

export const smsAssignNumbersValues = (values, campaign) => {
  const campaignData = {
    id: campaign.id,
    routing_mode: values.routing_mode
  };

  if (campaign.attributes.run_mode !== "manual" || values.routing_mode !== "fcfs") {
    campaignData.smart_send = values.smart_send;
  }

  // todo extract this
  if (values.sourceables?.length) {
    let ary = [];
    campaignData.sourceables = values.sourceables.reduce((acc, item) => {
      ary = item.value.split("-");
      acc[ary[0]] = acc[ary[0]] || [];
      acc[ary[0]].push(ary[1]);
      return acc;
    }, {});
  }

  return campaignData;
};

export const smsAssignNumbersInitialValues = (campaign) => {
  const initialValues = {};

  initialValues.smart_send = campaign.attributes.smart_send;
  initialValues.routing_mode = campaign.attributes.routing_mode;

  return initialValues;
};

export const emailAssignEmailsValues = (values, campaign) => {
  const campaignData = {
    id: campaign.id,
    routing_mode: values.routing_mode,
    track_opens: campaign.attributes.track_opens,
    track_links: campaign.attributes.track_links
  };

  if (campaign.attributes.run_mode !== "manual" || values.routing_mode !== "fcfs") {
    campaignData.smart_send = values.smart_send;
  }

  // todo extract this
  if (values.sourceables?.length) {
    let ary = [];
    campaignData.sourceables = values.sourceables.reduce((acc, item) => {
      ary = item.value.split("-");
      acc[ary[0]] = acc[ary[0]] || [];
      acc[ary[0]].push(ary[1]);
      return acc;
    }, {});
  }

  return campaignData;
};

export const emailAssignEmailsInitialValues = (campaign) => {
  const initialValues = {};

  initialValues.smart_send = campaign.attributes.smart_send;
  initialValues.track_opens = campaign.attributes.track_opens;
  initialValues.track_links = campaign.attributes.track_links;
  initialValues.routing_mode = campaign.attributes.routing_mode;

  return initialValues;
};

export const callAssignNumbersValues = (values, campaign) => {
  const campaignData = {
    id: campaign.id,
    acw_time: values.acw_time,
    routing_mode: values.routing_mode,
    allow_acw_override: values.allow_acw_override
  };

  if (campaign.attributes.run_mode !== "manual" || values.routing_mode !== "fcfs") {
    campaignData.smart_send = values.smart_send;
  }

  if (values.allow_acw_override) {
    campaignData.max_acw_override_time = values.max_acw_override_time;
  }

  // todo extract this
  if (values.sourceables?.length) {
    let ary = [];
    campaignData.sourceables = values.sourceables.reduce((acc, item) => {
      ary = item.value.split("-");
      acc[ary[0]] = acc[ary[0]] || [];
      acc[ary[0]].push(ary[1]);
      return acc;
    }, {});
  }

  return campaignData;
};

export const callAssignNumbersInitialValues = (campaign) => {
  const initialValues = {};

  initialValues.acw_time = campaign.attributes.acw_time;
  initialValues.smart_send = campaign.attributes.smart_send;
  initialValues.hide_inbound_calls_from_reps = campaign.attributes.hide_inbound_calls_from_reps;
  initialValues.routing_mode = campaign.attributes.routing_mode;
  initialValues.allow_acw_override = campaign.attributes.allow_acw_override;
  initialValues.max_acw_override_time = campaign.attributes.max_acw_override_time;

  return initialValues;
};

export const messagesInitialValues = (campaign, campaignTemplates) => {
  const initialValues = { templates: [] };

  campaign.attributes.campaign_template_ids.forEach((id) => {
    const data = { id };
    const campaignTemplate = campaignTemplates[id];

    if (campaignTemplate.attributes.template_id) {
      data.template_id = campaignTemplate.attributes.template_id;
    } else if (campaignTemplate.attributes.template_type === "email") {
      // NOTE: This is set in the template component as we need to delay the insertion so counter component can pick up the length
      // data.body = campaignTemplate.attributes.body;
      data.subject = campaignTemplate.attributes.subject;
    }

    initialValues.templates.push(data);
  });

  if (!initialValues.templates.length) initialValues.templates.push(undefined);

  return initialValues;
};

export const callScriptInitialValues = (campaign, campaignTemplates) => {
  const initialValues = messagesInitialValues(campaign, campaignTemplates);
  initialValues.has_playbook = campaign.attributes.has_playbook;
  initialValues.playbook_fields = campaign.attributes.playbook_fields.map((field) => ({
    label: field.label,
    options: field.options,
    enabled: field.enabled,
    required: field.required,
    field_type: fieldTypeOptionObject[field.field_type]
  }));
  return initialValues;
};

export const callScriptValues = (values, campaign) => {
  const payload = { ...values, id: campaign.id };
  if (values.has_playbook) {
    payload.playbook_fields = values.playbook_fields.map((field) => {
      const playbookField = {
        label: field.label,
        enabled: field.enabled,
        options: field.options,
        required: field.required,
        field_type: field.field_type.value
      };
      return playbookField;
    });
  }
  return payload;
};

export const emailMessagesInitialValues = (campaign, campaignTemplates) => {
  const initialValues = messagesInitialValues(campaign, campaignTemplates);
  initialValues.email_type = campaign.attributes.email_type;
  initialValues.signature_type = campaign.attributes.signature_type;
  // TODO should I use this or use the useEffect in the component??
  if (campaign.attributes.signature_type === "new_signature") {
    initialValues.signature_body = campaign.attributes.signature_body;
  }
  initialValues.include_brand = campaign.attributes.include_brand;
  initialValues.include_opt_out = campaign.attributes.include_opt_out;
  return initialValues;
};

export const itemableTypes = {
  sms: "SMS",
  call: "Call",
  email: "Email"
};

export const parseAudienceStats = ({ attributes }) => {
  const audiencesCount = attributes.audiences_count;
  const stats = { audiencesCount: { label: "Total", count: audiencesCount } };
  stats.activeAudiencesCount = {
    label: "Active",
    count: attributes.active_audiences_count,
    percentage: percentageOf(attributes.active_audiences_count, audiencesCount)
  };
  stats.pausedAudiencesCount = {
    label: "Paused",
    count: attributes.paused_audiences_count,
    percentage: percentageOf(attributes.paused_audiences_count, audiencesCount)
  };
  stats.failedAudiencesCount = {
    label: "Failed",
    count: attributes.failed_audiences_count,
    percentage: percentageOf(attributes.failed_audiences_count, audiencesCount)
  };
  stats.bouncedAudiencesCount = {
    label: "Bounced",
    count: attributes.bounced_audiences_count,
    percentage: percentageOf(attributes.bounced_audiences_count, audiencesCount)
  };
  stats.optedOutAudiencesCount = {
    label: "Opt-outs",
    count: attributes.opted_out_audiences_count,
    percentage: percentageOf(attributes.opted_out_audiences_count, audiencesCount)
  };
  stats.exitedAudiencesCount = {
    label: "Finished",
    count: attributes.exited_audiences_count,
    percentage: percentageOf(attributes.exited_audiences_count, audiencesCount)
  };
  return stats;
};

export const parseEmailStats = ({ attributes }) => {
  const audiencesCount = attributes.audiences_count;
  const stats = {
    sentCount: {
      label: "Sent",
      count: attributes.sent_count,
      percentage: percentageOf(attributes.sent_count, audiencesCount)
    }
  };
  stats.failedAudiencesCount = {
    label: "Failed",
    count: attributes.failed_count,
    percentage: percentageOf(attributes.failed_count, audiencesCount)
  };
  stats.noRepliesCount = {
    label: "No replies",
    count: attributes.not_replied_count,
    percentage: percentageOf(attributes.not_replied_count, audiencesCount)
  };
  stats.repliedCount = {
    label: "Paused",
    count: attributes.replied_count,
    percentage: percentageOf(attributes.replied_count, audiencesCount)
  };
  stats.bouncedAudiencesCount = {
    label: "Bounced",
    count: attributes.bounced_audiences_count,
    percentage: percentageOf(attributes.bounced_audiences_count, audiencesCount)
  };
  stats.optedOutAudiencesCount = {
    label: "Opt-outs",
    count: attributes.opted_out_audiences_count,
    percentage: percentageOf(attributes.opted_out_audiences_count, audiencesCount)
  };
  return stats;
};

export const parseSmsStats = ({ attributes }) => {
  const audiencesCount = attributes.audiences_count;
  const stats = {
    sentCount: {
      label: "Sent",
      count: attributes.sent_count,
      percentage: percentageOf(attributes.sent_count, audiencesCount)
    }
  };
  stats.failedAudiencesCount = {
    label: "Failed",
    count: attributes.failed_count,
    percentage: percentageOf(attributes.failed_count, audiencesCount)
  };
  stats.noRepliesCount = {
    label: "No replies",
    count: attributes.not_replied_count,
    percentage: percentageOf(attributes.not_replied_count, audiencesCount)
  };
  stats.repliedCount = {
    label: "Paused",
    count: attributes.replied_count,
    percentage: percentageOf(attributes.replied_count, audiencesCount)
  };
  stats.optedOutAudiencesCount = {
    label: "Opt-outs",
    count: attributes.opted_out_audiences_count,
    percentage: percentageOf(attributes.opted_out_audiences_count, audiencesCount)
  };
  return stats;
};

export const parseCallStats = ({ attributes }, dispositions) => {
  const dialCount = attributes.dials_count;
  const stats = { dialCount: { label: "Total dials", count: dialCount } };
  stats.connectedAudiencesCount = {
    label: "Connected",
    count: attributes.connected_count,
    percentage: percentageOf(attributes.connected_count, dialCount)
  };
  stats.notConnectedAudiencesCount = {
    label: "Not connected",
    count: attributes.not_connected_count,
    percentage: percentageOf(attributes.not_connected_count, dialCount)
  };
  Object.values(dispositions || {}).forEach(({ attributes: { dials_count: count, call_disposition_name: name } }) => {
    stats[name] = { label: name, count, percentage: percentageOf(count, dialCount) };
  });
  return stats;
};
