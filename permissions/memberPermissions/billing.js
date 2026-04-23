export const canViewBillingDetails = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_billing_details;

export const canEditBillingDetails = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.edit_billing_details;
