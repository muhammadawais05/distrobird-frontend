export const canEditOfficeHours = ({
  member,
  record,
  permissionType,
  memberPermissionsGraph,
  memberSubscriptionsGraph
}) => {
  if (permissionType === "role") {
    if (memberPermissionsGraph?.edit_any_office_hours) return true;
    if (!record) return false;
    if (
      memberPermissionsGraph?.edit_own_teams_office_hours &&
      record.type === "team" &&
      member.attributes.team_ids_hash[record.id]
    ) {
      return true;
    }
    if (memberPermissionsGraph?.edit_own_office_hours && record.type === "member" && record.id === member.id) {
      return true;
    }
    return false;
  }

  if (record === "team") return memberSubscriptionsGraph?.set_team_office_hours;

  if (record === "member") return memberSubscriptionsGraph?.set_member_office_hours;

  return false;
};
