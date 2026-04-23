const canEditSmsSettings = ({ member, record, memberPermissionsGraph }) => {
  if (memberPermissionsGraph?.edit_any_sms_settings) return true;
  if (!record) return false;
  if (
    memberPermissionsGraph?.edit_own_teams_sms_settings &&
    record.type === "team" &&
    member.attributes.team_ids_hash[record.id]
  ) {
    return true;
  }
  if (
    memberPermissionsGraph?.edit_own_sms_settings &&
    record.type === "member" &&
    record.id === member.id
  ) {
    return true;
  }
  return false;
};

export const canChooseSmsFixedOrderRanking = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.fixed_order_sms_routing_allowed;

export const canChooseSmsRoundRobinRanking = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.round_robin_sms_routing_allowed;

export const canChooseSmsLongestIdleRanking = ({ memberSubscriptionsGraph }) =>
  memberSubscriptionsGraph?.longest_idle_sms_routing_allowed;

export default canEditSmsSettings;
