export const canEditCallSettings = ({
  member,
  record,
  permissionType,
  memberPermissionsGraph,
  memberSubscriptionsGraph
}) => {
  if (permissionType !== "role") return memberSubscriptionsGraph?.purchased_voice;

  if (memberPermissionsGraph?.edit_any_call_settings) return true;
  if (!record) return false;
  if (
    memberPermissionsGraph?.edit_own_teams_call_settings &&
    record.type === "team" &&
    member.attributes.team_ids_hash[record.id]
  ) {
    return true;
  }
  if (memberPermissionsGraph?.edit_own_call_settings && record.type === "member" && record.id === member.id) {
    return true;
  }
  return false;
};

export const canViewCallDispositions = ({ memberPermissionsGraph }) => memberPermissionsGraph?.read_call_dispositions;

export const canCreateCallDispositions = ({ permissionType, memberPermissionsGraph, memberSubscriptionsGraph }) => {
  if (permissionType === "role") {
    return memberPermissionsGraph?.create_call_dispositions;
  }

  return memberSubscriptionsGraph?.call_dispositions_allowed;
};

export const canEditCallDispositions = ({ memberPermissionsGraph }) => memberPermissionsGraph?.edit_call_dispositions;

export const canDeleteCallDispositions = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.delete_call_dispositions;

export const canViewCallPurposes = ({ memberPermissionsGraph }) => memberPermissionsGraph?.read_call_purposes;

export const canCreateCallPurposes = ({ memberPermissionsGraph }) => memberPermissionsGraph?.create_call_purposes;

export const canEditCallPurposes = ({ memberPermissionsGraph }) => memberPermissionsGraph?.edit_call_purposes;

export const canDeleteCallPurposes = ({ memberPermissionsGraph }) => memberPermissionsGraph?.delete_call_purposes;

export const canChooseCallsFixedOrderRanking = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.fixed_order_call_routing_allowed;

export const canChooseCallsRoundRobinRanking = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.round_robin_call_routing_allowed;

export const canChooseCallsLongestIdleRanking = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.longest_idle_call_routing_allowed;

export const canChooseCallsFallbackHandlingOption = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.custom_fallback_routing_allowed;

export const canLogCallSentiment = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.caller_sentiment_analysis_allowed;

export const canTranscribeConference = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.call_transcriptions_allowed;

export const canEditOutsideOfficeHoursCallRouting = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.outside_office_hours_routing_allowed;

export const canAllowAcwOverride = ({ memberSubscriptionsGraph }) => memberSubscriptionsGraph?.acw_override_allowed;

export const canBargeIntoConference = ({ memberSubscriptionsGraph }) => memberSubscriptionsGraph?.call_barge_in_allowed;

export const canMonitorConference = ({ memberSubscriptionsGraph }) => memberSubscriptionsGraph?.call_listen_allowed;

export const canWhisperInConference = ({ memberSubscriptionsGraph }) => memberSubscriptionsGraph?.call_whisper_allowed;
