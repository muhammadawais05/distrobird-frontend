export const canReadStatuses = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_statuses;

export const canCreateStatuses = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.create_statuses;

export const canDeleteStatuses = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.delete_statuses;
