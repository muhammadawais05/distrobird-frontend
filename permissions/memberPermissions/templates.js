export const canCreateTemplates = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.create_templates;

export const canDeleteTemplates = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.delete_templates;

export const canReadTemplates = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_templates;

export const canEditTemplates = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.edit_templates;

export const canAddOrRemoveTemplatesFromFolder = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.add_or_remove_templates_from_folder;
