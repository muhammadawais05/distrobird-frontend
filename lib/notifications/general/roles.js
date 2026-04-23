import RoleChanged from "../../../containers/common/notifications/generalNotifications/roles/roleChanged";

const wrapperClassName = "notification-card for-incoming-call";

const afterRoleChanged = () => {
  return { wrapperClassName, component: RoleChanged };
};

export { afterRoleChanged };
