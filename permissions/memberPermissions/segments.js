export const canReadSegments = ({ memberPermissionsGraph }) => memberPermissionsGraph?.read_segments;

export const canCreateSegments = ({ permissionType, memberPermissionsGraph, memberSubscriptionsGraph }) => {
  if (permissionType === "role") {
    return memberPermissionsGraph?.create_segments;
  }
  return memberSubscriptionsGraph?.segments_allowed;
};

export const canEditSegments = ({ memberPermissionsGraph }) => memberPermissionsGraph?.edit_segments;

export const canDeleteSegments = ({ memberPermissionsGraph }) => memberPermissionsGraph?.delete_segments;
