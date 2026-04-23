import PropTypes from "prop-types";
import { v4 as uuidv4 } from "uuid";

import { afterRoleChanged } from "./roles";
import { afterLicenseChanged } from "./licenses";
import GeneralNotification from "../../../containers/common/notifications/generalNotifications";

const actionsObj = { afterRoleChanged, afterLicenseChanged };

const wrapperClassName = "notification-card";

// NOTE: component or actionKey or notificationText respectively
const generalNotification = ({
  resource,
  actionKey,
  component,
  componentId,
  notificationText,
  autoDismiss = true,
  autoDismissTimeout
}) => {
  const action = actionsObj[actionKey]?.();

  const Notification =
    component ||
    action?.component ||
    ((props) => {
      return <GeneralNotification {...props} notificationText={notificationText} />;
    });

  Notification.propTypes = {
    componentId: PropTypes.string.isRequired
  };

  return {
    [resource]: [
      {
        resource,
        autoDismiss,
        component: Notification,
        id: componentId || uuidv4(),
        wrapperClassName: action?.wrapperClassName || wrapperClassName,
        autoDismissTimeout: action?.autoDismissTimeout || autoDismissTimeout
      }
    ]
  };
};

export default generalNotification;
