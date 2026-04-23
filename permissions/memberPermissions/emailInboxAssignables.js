export const canCreateEmailInboxAssignables = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.create_email_inbox_assignables;

export const canDeleteEmailInboxAssignables = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.delete_email_inbox_assignables;

export const canAssignOrUnassignAnyEmailInboxAssignables = ({
  memberPermissionsGraph
}) =>
  memberPermissionsGraph?.assign_or_unassign_email_inbox_assignables_from_any_assignable;

export const canAssignOrUnassignEmailInboxAssignables = ({
  member,
  record,
  memberPermissionsGraph
}) => {
  if (
    memberPermissionsGraph?.assign_or_unassign_email_inbox_assignables_from_any_assignable
  )
    return true;
  if (!record) return false;

  if (
    record.type === "team" &&
    !record.attributes.default &&
    member.attributes.team_ids_hash[record.id] &&
    memberPermissionsGraph?.assign_or_unassign_email_inbox_assignables_from_own_teams
  ) {
    return true;
  }

  return (
    member.id === record.id &&
    record.type === "member" &&
    memberPermissionsGraph?.assign_or_unassign_email_inbox_assignables_from_self
  );
};

export const canEditEmailInboxAssignables = ({
  member,
  record,
  memberPermissionsGraph
}) => {
  if (memberPermissionsGraph?.edit_any_email_inbox_assignables) return true;
  if (!record) return false;
  if (
    memberPermissionsGraph?.edit_own_teams_email_inbox_assignables &&
    record.type === "team" &&
    !record.attributes.default &&
    member.attributes.team_ids_hash[record.id]
  ) {
    return true;
  }
  if (
    memberPermissionsGraph?.edit_own_email_inbox_assignables &&
    record.type === "member" &&
    record.id === member.id
  ) {
    return true;
  }
  return false;
};
