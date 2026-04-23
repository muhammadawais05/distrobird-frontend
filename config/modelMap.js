// Use singular names
const MAPS = {
  team: "Core::Team",
  group: "Core::Group",
  sms: "Messaging::Sms",
  member: "Core::Member",
  person: "Core::Person",
  segment: "Core::Segment",
  email: "Messaging::Email",
  number: "Messaging::Number",
  conference: "Call::Conference",
  campaign: "Campaigns::Campaign",
  template: "Messaging::Template",
  site_visitor: "Widget::SiteVisitor",
  email_inbox: "Messaging::EmailInbox",
  number_group: "Messaging::NumberGroup",
  sms_campaign: "Campaigns::SmsCampaign",
  call_campaign: "Campaigns::CallCampaign",
  sequence_item: "Campaigns::SequenceItem",
  call_disposition: "Call::CallDisposition",
  email_campaign: "Campaigns::EmailCampaign",
  email_inbox_assignable: "Messaging::EmailInboxAssignable",
  // TODO we should make the key cases consistent.. i think underscore is better here since in some cases it's easier to drop into normalized data
  platformAddon: "Admin::PlatformAddon",
  verifiedNumber: "Messaging::VerifiedNumber",
  platformFeatureGroup: "Admin::PlatformFeatureGroup"
};

const MODEL_NAMES = Object.keys(MAPS).reduce((acc, item) => {
  acc[MAPS[item]] = item;
  return acc;
}, {});

const getModel = (value) => MAPS[value];

export const getModelName = (model) => MODEL_NAMES[model];

export default getModel;
