export const canCreateTemplateFolders = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.create_template_folders;

export const canDeleteTemplateFolders = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.delete_template_folders;

export const canReadTemplateFolders = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_template_folders;

export const canEditTemplateFolders = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.edit_template_folders;
