export const canReadInvoices = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_invoices;

export const canCreateInvoices = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.create_invoices;

export const canEditInvoices = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.edit_invoices;

export const canDeleteInvoices = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.delete_invoices;
