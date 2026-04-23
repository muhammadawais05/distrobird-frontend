export const canCreateNumbers = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.create_numbers;

export const canDeleteNumbers = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.delete_numbers;

export const canReadNumbers = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_numbers;

export const canAddOrRemoveNumbersFromGroup = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.add_or_remove_numbers_from_group;

export const canAssignOrUnassignNumberables = ({
  member,
  record,
  memberPermissionsGraph
}) => {
  if (
    memberPermissionsGraph?.assign_or_unassign_numberables_from_any_assignable
  )
    return true;
  if (!record) return false;

  if (
    record.type === "team" &&
    !record.attributes.default &&
    member.attributes.team_ids_hash[record.id] &&
    memberPermissionsGraph?.assign_or_unassign_numberables_from_own_teams
  ) {
    return true;
  }

  return (
    memberPermissionsGraph?.assign_or_unassign_numberables_from_self &&
    record.type === "member" &&
    member.id === record.id
  );
};
