export const canChooseManualRunMode = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.manual_run_mode_allowed;

export const canChoosePreviewDialing = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.preview_dialer_allowed;

export const canChoosePredictiveDialing = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.predictive_dialer_allowed;

export const canChooseCustomRunWindow = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.custom_sending_window_allowed;

export const canChooseMemberSmartSend = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.member_smart_send_allowed;

export const canReadCampaigns = ({ memberPermissionsGraph }) => memberPermissionsGraph?.read_campaigns;

export const canEditCampaigns = ({ memberPermissionsGraph }) => memberPermissionsGraph?.edit_campaigns;

export const canCreateCampaigns = ({ memberPermissionsGraph }) => memberPermissionsGraph?.create_campaigns;

export const canDeleteCampaigns = ({ memberPermissionsGraph }) => memberPermissionsGraph?.delete_campaigns;

export const canChoosePowerDialing = ({ memberSubscriptionsGraph }) => memberSubscriptionsGraph?.power_dialer_allowed;

export const canAddExclusions = ({ memberSubscriptionsGraph }) => memberSubscriptionsGraph?.campaign_exclusions_allowed;
export const canAddPlaybook = ({ memberSubscriptionsGraph }) => memberSubscriptionsGraph?.campaign_playbook_allowed;

export const canCreateStepRule = ({ record: sequenceItem, memberSubscriptionsGraph }) => {
  const maxAllowed = memberSubscriptionsGraph?.max_num_of_rules_per_steps || 0;
  return maxAllowed === "unlimited" || maxAllowed > sequenceItem.attributes.rules_count;
};

export const canCreateSmsStep = ({ record: sequence, memberSubscriptionsGraph }) => {
  const maxAllowed = memberSubscriptionsGraph?.max_channel_types_allowed || 0;
  if (maxAllowed === "unlimited") return true;

  let channelsCount = 0;
  channelsCount += sequence.attributes.calls_steps_count ? 1 : 0;
  channelsCount += sequence.attributes.email_steps_count ? 1 : 0;
  return maxAllowed > channelsCount;
};

export const canCreateCallStep = ({ record: sequence, memberSubscriptionsGraph }) => {
  const maxAllowed = memberSubscriptionsGraph?.max_channel_types_allowed || 0;
  if (maxAllowed === "unlimited") return true;

  let channelsCount = 0;
  channelsCount += sequence.attributes.sms_steps_count ? 1 : 0;
  channelsCount += sequence.attributes.email_steps_count ? 1 : 0;
  return maxAllowed > channelsCount;
};

export const canCreateEmailStep = ({ record: sequence, memberSubscriptionsGraph }) => {
  const maxAllowed = memberSubscriptionsGraph?.max_channel_types_allowed || 0;
  if (maxAllowed === "unlimited") return true;

  let channelsCount = 0;
  channelsCount += sequence.attributes.sms_steps_count ? 1 : 0;
  channelsCount += sequence.attributes.calls_steps_count ? 1 : 0;
  return maxAllowed > channelsCount;
};

export const canCreateSequenceStep = ({ record: sequence, memberSubscriptionsGraph }) => {
  const maxAllowed = memberSubscriptionsGraph?.max_num_of_steps_per_sequence || 0;
  return maxAllowed === "unlimited" || maxAllowed > sequence.attributes.steps_count;
};

export const canCreateCallCampaigns = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.call_campaigns_allowed;

export const canCreateEmailCampaigns = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.email_campaigns_allowed;

export const canCreateSmsCampaigns = ({ memberSubscriptionsGraph }) => memberSubscriptionsGraph?.sms_campaigns_allowed;

export const canCreateCampaignVariants = ({ memberSubscriptionsGraph }) => memberSubscriptionsGraph?.ab_testing_allowed;
