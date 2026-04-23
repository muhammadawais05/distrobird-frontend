export const canViewTags = ({ memberPermissionsGraph }) => memberPermissionsGraph?.read_tags;

export const canCreateTags = ({ memberPermissionsGraph }) => memberPermissionsGraph?.create_tags;

export const canEditTags = ({ memberPermissionsGraph }) => memberPermissionsGraph?.edit_tags;

export const canDeleteTags = ({ memberPermissionsGraph }) => memberPermissionsGraph?.delete_tags;
