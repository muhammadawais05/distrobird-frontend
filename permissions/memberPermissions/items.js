export const canReadItems = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_items;

export const canCreateItems = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.create_items;

export const canEditItems = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.edit_items;

export const canDeleteItems = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.delete_items;
