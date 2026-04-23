import PropTypes from "prop-types";
import { v4 as uuidv4 } from "uuid";

import { afterCreateItem } from "./items";
import { afterCreateTask } from "./tasks";
import { afterCreateTeam } from "./teams";
import { afterCreateGroup } from "./groups";
import { afterBuyNumbers } from "./numbers";
import { afterInviteMember } from "./members";
import { afterUpgradeModal } from "./billing";
import { afterCreateInvoice } from "./invoices";
import { afterCreateSegment } from "./segments";
import { afterCreateTemplate } from "./templates";
import { afterCreateCampaign } from "./campaigns";
import { afterCreateNumberGroup } from "./numberGroups";
import { afterAddPerson, afterImportPeople } from "./people";
import PostActionNotification from "../../../containers/common/notifications/postActionNotifications";

const actionsObj = {
  afterAddPerson,
  afterCreateTeam,
  afterCreateTask,
  afterCreateItem,
  afterBuyNumbers,
  afterCreateGroup,
  afterUpgradeModal,
  afterImportPeople,
  afterInviteMember,
  afterCreateSegment,
  afterCreateInvoice,
  afterCreateCampaign,
  afterCreateTemplate,
  afterCreateNumberGroup
};

const postActions = ({ auth, resource, actionKey, options = {}, autoDismiss = true }) => {
  const Notification = ({ componentId }) => {
    return (
      <PostActionNotification
        options={options}
        resource={resource}
        componentId={componentId}
        actionObj={actionsObj[actionKey]({ auth, resource, options })}
      />
    );
  };

  Notification.propTypes = {
    componentId: PropTypes.string.isRequired
  };

  return {
    post_actions: [
      {
        autoDismiss,
        id: uuidv4(),
        component: Notification,
        resource: "post_actions",
        wrapperClassName: "notification-card for-post-action"
      }
    ]
  };
};

export default postActions;
