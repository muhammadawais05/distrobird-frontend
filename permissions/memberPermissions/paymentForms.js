export const canReadPaymentForms = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_payment_forms;

export const canCreatePaymentForms = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.create_payment_forms;

export const canEditPaymentForms = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.edit_payment_forms;

export const canDeletePaymentForms = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.delete_payment_forms;
