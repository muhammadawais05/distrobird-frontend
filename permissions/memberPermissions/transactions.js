export const canReadTransactions = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_transactions;

export const canCreateTransactions = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.create_transactions;

export const canRefundTransactions = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.refund_transactions;

export const canCancelOrganizationSubscriptions = ({
  memberPermissionsGraph
}) => memberPermissionsGraph?.cancel_organization_subscriptions;
