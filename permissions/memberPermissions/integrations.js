export const canCreateIntegration = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.create_integration;

export const canEditIntegration = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.edit_integration;

export const canDeleteIntegration = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.delete_integration;
