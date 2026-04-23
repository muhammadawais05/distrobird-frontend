export const canReadTeams = ({ memberPermissionsGraph }) => memberPermissionsGraph?.read_teams;

export const canCreateTeams = ({ memberPermissionsGraph }) => memberPermissionsGraph?.create_teams;

export const canEditTeams = ({ record, member, memberPermissionsGraph }) => {
  if (memberPermissionsGraph?.edit_any_teams) return true;
  if (!record) return false;

  return (
    !record.attributes.default && memberPermissionsGraph?.edit_own_teams && member.attributes.team_ids_hash[record.id]
  );
};

export const canDeleteTeams = ({ member, record, memberPermissionsGraph }) => {
  if (memberPermissionsGraph?.delete_any_teams) return true;
  if (!record) return false;

  return (
    !record.attributes.default && memberPermissionsGraph?.delete_own_teams && member.attributes.team_ids_hash[record.id]
  );
};
