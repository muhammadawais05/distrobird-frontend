export const canEditOrganization = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.edit_organization;
