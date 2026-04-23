export const canReadGroups = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_groups;

export const canCreateGroups = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.create_groups;

export const canEditGroups = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.edit_groups;

export const canDeleteGroups = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.delete_groups;
