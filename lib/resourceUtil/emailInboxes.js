import qs from "qs";

import { url } from "../object";
import CREDS from "../../config/creds";
import getPath from "../../config/url";

// todo remove
const fields = [
  "name_in_email",
  "max_emails_sent_per_day",
  "email_signature",
  "always_include_signature",
  "opt_out_statement",
  "alias_email",
  "alias_name",
  "always_include_opt_out_statement",

  "track_email_opening",
  "track_link_clicking",
  "email_recipients"
];

// todo remove
export const emailPreferencesInitialValues = (emailSettings) => {
  const initialValues = { id: emailSettings.id };
  fields.forEach((field) => {
    initialValues[field] = emailSettings.attributes[field];
  });
  return initialValues;
};

// todo remove
export const emailPreferencesFinalValues = (values) => {
  const finalValues = { id: values.id };
  fields.forEach((field) => {
    finalValues[field] = values[field] || null;
  });
  return finalValues;
};

export const EMAIL_PROVIDER_ICONS = {
  ews: "office-365.svg",
  eas: "office-365.svg",
  graph: "office-365.svg",
  yahoo: "yahoo-logo.png",
  nylas: "nylas-icon.png",
  gmail: "google-icon.svg",
  icloud: "icloud-icon.png",
  outlook: "office-365.svg",
  hotmail: "office-365.svg",
  exchange: "office-365.svg",
  office365: "office-365.svg"
};

export const redirectToNylas = (stateStr, loginHint, provider = undefined) => {
  const nylasCreds = CREDS[process.env.NEXT_PUBLIC_STAGE].nylas;
  const data = {
    ...nylasCreds.credentials,
    redirect_uri: `${url}${getPath("connectEmailRedirectPath").as}`,
    // TODO: maybe add a token
    // NOTE: using encodeURIComponent since it encodes # and doesn't encode --
    state: encodeURIComponent(`${stateStr}--${window.location.href}`)
  };
  if (provider) data.provider = provider;
  if (loginHint) data.login_hint = loginHint;

  const str = qs.stringify(data);
  window.location.replace(`${nylasCreds.url}?${str}`);
};

export const dailySendPeriods = [
  { label: "Unlimited", value: "unlimited" },
  { label: "Per day", value: "day" }
];

export const routingModes = [
  {
    value: "longest_idle",
    label: "Longest Idle"
  },
  {
    value: "fixed_order",
    label: "Fixed Order"
  },
  {
    value: "round_robin",
    label: "Round Robin"
  },
  {
    value: "simultaneous",
    label: "Simultaneous",
    toolTip: "Conversation is automatically assigned to team member who responds first"
  }
];

export const emailSettingsValues = (values, emailInboxAssignableId) => {
  const data = {
    name: values.name,
    id: emailInboxAssignableId,
    route_mode: values.route_mode,
    include_brand: values.include_brand,
    daily_send_limit: values.daily_send_limit,
    track_email_opens: values.track_email_opens,
    track_link_clicks: values.track_link_clicks,
    auto_enrich_contacts: values.auto_enrich_contacts,
    many_recipients_warning: values.many_recipients_warning,
    emails_to_cc: values.emails_to_cc?.map(({ name }) => name),
    emails_to_bcc: values.emails_to_bcc?.map(({ name }) => name),
    notify_of_mailbox_sync_errors: values.notify_of_mailbox_sync_errors,
    many_recipients_warning_count: values.many_recipients_warning_count || 1
  };

  if (values.daily_send_limit === "day") data.daily_start_count = values.daily_start_count;

  return data;
};

export const emailSettingsInitialValues = (emailInboxAssignable) => {
  const initialValues = {
    name: emailInboxAssignable.attributes.name,
    route_mode: emailInboxAssignable.attributes.route_mode,
    many_recipients_warning: emailInboxAssignable.attributes.many_recipients_warning,
    include_brand: emailInboxAssignable.attributes.include_brand,
    notify_of_mailbox_sync_errors: emailInboxAssignable.attributes.notify_of_mailbox_sync_errors,
    many_recipients_warning_count: emailInboxAssignable.attributes.many_recipients_warning_count,
    emails_to_cc: emailInboxAssignable.attributes.emails_to_cc?.map((email) => ({ name: email })),
    emails_to_bcc: emailInboxAssignable.attributes.emails_to_bcc?.map((email) => ({ name: email })),
    daily_send_limit: emailInboxAssignable.attributes.daily_send_limit,
    track_email_opens: emailInboxAssignable.attributes.track_email_opens,
    track_link_clicks: emailInboxAssignable.attributes.track_link_clicks,
    auto_enrich_contacts: emailInboxAssignable.attributes.auto_enrich_contacts
  };

  if (emailInboxAssignable.attributes.daily_send_limit === "day")
    initialValues.daily_start_count = emailInboxAssignable.attributes.daily_start_count;

  return initialValues;
};
