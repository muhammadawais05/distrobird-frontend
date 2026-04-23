export const canViewSequences = ({ memberPermissionsGraph }) => memberPermissionsGraph?.read_sequences;

export const canEditSequences = ({ memberPermissionsGraph }) => memberPermissionsGraph?.edit_sequences;

export const canDeleteSequences = ({ memberPermissionsGraph }) => memberPermissionsGraph?.delete_sequences;

export const canCreateSequences = ({ memberPermissionsGraph }) => memberPermissionsGraph?.create_sequences;
