export const canReadDncs = ({ memberPermissionsGraph }) => memberPermissionsGraph?.read_dncs;

export const canCreateDncs = ({ permissionType, memberPermissionsGraph, memberSubscriptionsGraph }) => {
  if (permissionType === "role") {
    return memberPermissionsGraph?.add_to_dncs;
  }
  return memberSubscriptionsGraph?.dnc_list_allowed;
};

export const canBlockContact = ({ memberSubscriptionsGraph }) => memberSubscriptionsGraph?.block_list_allowed;

export const canUnblockContacts = ({ memberPermissionsGraph }) => memberPermissionsGraph?.unblock_contact;
