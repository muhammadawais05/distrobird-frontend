export const canCreateNumberGroups = ({ permissionType, memberPermissionsGraph, memberSubscriptionsGraph }) => {
  if (permissionType === "role") {
    return memberPermissionsGraph?.create_number_groups;
  }
  return memberSubscriptionsGraph?.number_groups_allowed;
};

export const canDeleteNumberGroups = ({ memberPermissionsGraph }) => memberPermissionsGraph?.delete_number_groups;

export const canReadNumberGroups = ({ memberPermissionsGraph }) => memberPermissionsGraph?.read_number_groups;

export const canEditNumberGroups = ({ memberPermissionsGraph }) => memberPermissionsGraph?.edit_number_groups;

export const canAssignOrUnassignNumberGroups = ({ member, record, memberPermissionsGraph }) => {
  if (memberPermissionsGraph?.assign_or_unassign_number_groups_from_any_assignable) return true;
  if (!record) return false;

  if (
    record.type === "team" &&
    member.attributes.team_ids_hash[record.id] &&
    memberPermissionsGraph?.assign_or_unassign_number_groups_from_own_teams
  ) {
    return true;
  }

  return (
    member.id === record.id &&
    record.type === "member" &&
    memberPermissionsGraph?.assign_or_unassign_number_groups_from_self
  );
};
