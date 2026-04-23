import PropTypes from "prop-types";
import { useCallback, useState } from "react";

import Sms from "./sms/index";
import Widget from "./widget/index";
import EmailInboxes from "./emailInbox/index";
import { checkMemberCan } from "../can/member";
import DistroModal from "../../../components/modal";
import AddChannelModal from "./addChannelModal/index";
import LineSkeleton from "../../../components/skeletons/common/line";
import { CREATE_SITE_WIDGETS, CREATE_EMAIL_INBOX_ASSIGNABLES } from "../../../config/ability/constants";

const CREATE_SITE_WIDGET_ACTIONS = [CREATE_SITE_WIDGETS];
const CREATE_EMAIL_INBOX_ASSIGNABLES_ACTIONS = [CREATE_EMAIL_INBOX_ASSIGNABLES];

const MessagingChannel = ({ auth, online, isDefault, assignable, assignableType }) => {
  const canCreateSiteWidget = checkMemberCan({
    auth,
    actions: CREATE_SITE_WIDGET_ACTIONS
  });

  const canCreateEmailInbox = checkMemberCan({
    auth,
    actions: CREATE_EMAIL_INBOX_ASSIGNABLES_ACTIONS
  });

  const [openAddChannelModal, setOpenAddChannelModal] = useState(false);

  const toggleAddChannelModal = useCallback(() => {
    return setOpenAddChannelModal((state) => !state);
  }, []);

  const renderAddChannelModal = () => (
    <DistroModal
      open={openAddChannelModal}
      closeModal={toggleAddChannelModal}
      modalClass="add-channel-modal relay-modal"
    >
      <AddChannelModal
        auth={auth}
        online={online}
        assignableId={assignable.id}
        assignableType={assignableType}
        canCreateEmailInbox={canCreateEmailInbox}
        canCreateSiteWidget={canCreateSiteWidget}
        toggleAddChannelModal={toggleAddChannelModal}
      />
    </DistroModal>
  );

  return (
    <>
      {!!assignable && renderAddChannelModal()}
      <div className="profile-settings-wrapper">
        <div className="settings-tab-container max-content">
          <div className="settings-tab-inner">
            <div className="settings-tab-inner-flex">
              <div>
                <div className="settings-tab-alert-content">
                  <p>
                    Connect a shared (personal) email inbox, enable Distrobird messenger to chat with site visitors and
                    track form submissions, and/or configure inbound &amps; outbound SMS for this team (yourself).
                  </p>
                </div>
                <div className="settings-tab-centered-btn-wrapper">
                  {assignable ? (
                    <button
                      type="button"
                      onClick={toggleAddChannelModal}
                      className="button is-rounded is-large is-dark"
                    >
                      <b>Add channel</b>
                    </button>
                  ) : (
                    <LineSkeleton width={150} height={40} circle />
                  )}
                </div>
              </div>
            </div>
          </div>
          <EmailInboxes
            auth={auth}
            online={online}
            assignable={assignable}
            assignableType={assignableType}
            canCreate={canCreateEmailInbox}
            toggleAddChannelModal={toggleAddChannelModal}
          />
          <Sms auth={auth} online={online} assignable={assignable} assignableType={assignableType} />
          <Widget
            auth={auth}
            online={online}
            isDefault={isDefault}
            assignable={assignable}
            canCreate={canCreateSiteWidget}
            assignableType={assignableType}
          />
        </div>
      </div>
    </>
  );
};

MessagingChannel.defaultProps = {
  isDefault: false,
  assignable: undefined
};

MessagingChannel.propTypes = {
  isDefault: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  assignable: PropTypes.instanceOf(Object),
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default MessagingChannel;
