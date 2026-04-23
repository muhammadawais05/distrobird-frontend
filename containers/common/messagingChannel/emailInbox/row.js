import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useEffect, useCallback } from "react";

import EmailInboxSlideout from "./slideout";
import ReassignModal from "./reassignModal";
import Image from "../../../../components/image";
import { titleize } from "../../../../lib/object";
import { checkMemberCan } from "../../can/member";
import DistroModal from "../../../../components/modal";
import updatePrompt from "../../../../actions/prompt/updatePrompt";
import LocalSlideOut from "../../../../components/slideOut/localSlideOut";
import { redirectToNylas, EMAIL_PROVIDER_ICONS } from "../../../../lib/resourceUtil/emailInboxes";
import { ASSIGN_OR_UNASSIGN_ANY_EMAIL_INBOX_ASSIGNABLES } from "../../../../config/ability/constants";
import destroyEmailInboxAssignable from "../../../../actions/emailInboxAssignables/destroyEmailInboxAssignable";

const EXTRA_CLASSES = ["settings-slideout"];
const REASSIGN_ACTIONS = [ASSIGN_OR_UNASSIGN_ANY_EMAIL_INBOX_ASSIGNABLES];

const EmailInboxRow = ({
  auth,
  online,
  canEdit,
  canDelete,
  emailInbox,
  assignable,
  redirecting,
  updatePrompt,
  assignableType,
  setRedirecting,
  mutateDataResource,
  emailInboxAssignableId,
  destroyEmailInboxAssignable
}) => {
  const [openSlideout, setOpenSlideout] = useState(false);
  const [openReassignModal, setOpenReassignModal] = useState(false);

  const canReassign = checkMemberCan({ auth, actions: REASSIGN_ACTIONS });

  const toggleSlideout = useCallback(() => {
    return setOpenSlideout((state) => !state);
  }, []);

  const toggleReassignModal = useCallback(() => {
    return setOpenReassignModal((state) => !state);
  }, []);

  useEffect(() => {
    if (!canEdit && openSlideout) toggleSlideout();
  }, [canEdit, openSlideout, toggleSlideout]);

  useEffect(() => {
    if (!canReassign && openReassignModal) toggleReassignModal();
  }, [canReassign, openReassignModal, toggleReassignModal]);

  const onEdit = () => {
    if (!redirecting) toggleSlideout();
  };

  const onReassign = () => {
    if (!redirecting) toggleReassignModal();
  };

  const onReconnect = () => {
    if (redirecting) return;

    setRedirecting(true);
    redirectToNylas(`${assignableType}--${assignable.id}--${auth.organization.id}`, emailInbox.attributes.source);
  };

  const deleteEmailInbox = () => {
    if (redirecting) return undefined;

    return destroyEmailInboxAssignable(emailInboxAssignableId)
      .then(() => {
        updatePrompt({ open: false });
        mutateDataResource("email_inbox_assignable", emailInboxAssignableId);
      })
      .catch();
  };

  const onDestroy = () => {
    updatePrompt({
      open: true,
      callback: deleteEmailInbox,
      headerText: "Un-assign site widget",
      message: `Remove ${emailInbox.attributes.source} from ${assignable.attributes.name}?`
    });
  };

  return (
    <>
      <DistroModal
        open={openReassignModal}
        closeModal={toggleReassignModal}
        modalClass="assign-number-modal relay-modal"
      >
        <ReassignModal
          auth={auth}
          online={online}
          assignableId={assignable.id}
          assignableType={assignableType}
          onCloseModal={toggleReassignModal}
          mutateDataResource={mutateDataResource}
          emailInboxAssignableId={emailInboxAssignableId}
        />
      </DistroModal>
      <LocalSlideOut open={openSlideout} extraClasses={EXTRA_CLASSES}>
        <EmailInboxSlideout
          auth={auth}
          online={online}
          assignableId={assignable.id}
          closeSlideout={toggleSlideout}
          assignableType={assignableType}
          emailInboxAssignableId={emailInboxAssignableId}
        />
      </LocalSlideOut>
      <div className="settings-misc-toggle-container">
        <div className="settings-misc-toggle-left-content">
          <Image
            alt=""
            className="misc-logo"
            src={`/images/${EMAIL_PROVIDER_ICONS[emailInbox.attributes.provider] || "nav-inbox.svg"}`}
          />
          {emailInbox.attributes.source} |{" "}
          {/* NOTE: sync_state (a nylas datapoint) will be blank until we start sync, so show status instead since status is an internal field */}
          <span className="custom-tag">{titleize(emailInbox.attributes.sync_state)}</span>
        </div>

        <div className="settings-misc-toggle-right-content">
          {canReassign && (
            <>
              <a onClick={onReassign}>Reassign</a>
              <span />
            </>
          )}
          {canEdit && <a onClick={onEdit}>Edit</a>}
          <span />
          <div className="settings-misc-status">
            {emailInbox.attributes.is_connected ? "Connected" : <a onClick={onReconnect}>Reconnect</a>}
          </div>
          {canDelete && (
            <div onClick={onDestroy} className="settings-misc-close-btn-wrapper">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path
                  fill="#1B2027"
                  d="M13.4099 11.9999L17.7099 7.70994C17.8982 7.52164 18.004 7.26624 18.004 6.99994C18.004 6.73364 17.8982 6.47825 17.7099 6.28994C17.5216 6.10164 17.2662 5.99585 16.9999 5.99585C16.7336 5.99585 16.4782 6.10164 16.2899 6.28994L11.9999 10.5899L7.70994 6.28994C7.52164 6.10164 7.26624 5.99585 6.99994 5.99585C6.73364 5.99585 6.47824 6.10164 6.28994 6.28994C6.10164 6.47825 5.99585 6.73364 5.99585 6.99994C5.99585 7.26624 6.10164 7.52164 6.28994 7.70994L10.5899 11.9999L6.28994 16.2899C6.19621 16.3829 6.12182 16.4935 6.07105 16.6154C6.02028 16.7372 5.99414 16.8679 5.99414 16.9999C5.99414 17.132 6.02028 17.2627 6.07105 17.3845C6.12182 17.5064 6.19621 17.617 6.28994 17.7099C6.3829 17.8037 6.4935 17.8781 6.61536 17.9288C6.73722 17.9796 6.86793 18.0057 6.99994 18.0057C7.13195 18.0057 7.26266 17.9796 7.38452 17.9288C7.50638 17.8781 7.61698 17.8037 7.70994 17.7099L11.9999 13.4099L16.2899 17.7099C16.3829 17.8037 16.4935 17.8781 16.6154 17.9288C16.7372 17.9796 16.8679 18.0057 16.9999 18.0057C17.132 18.0057 17.2627 17.9796 17.3845 17.9288C17.5064 17.8781 17.617 17.8037 17.7099 17.7099C17.8037 17.617 17.8781 17.5064 17.9288 17.3845C17.9796 17.2627 18.0057 17.132 18.0057 16.9999C18.0057 16.8679 17.9796 16.7372 17.9288 16.6154C17.8781 16.4935 17.8037 16.3829 17.7099 16.2899L13.4099 11.9999Z"
                />
              </svg>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

EmailInboxRow.propTypes = {
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  canDelete: PropTypes.bool.isRequired,
  redirecting: PropTypes.bool.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  setRedirecting: PropTypes.func.isRequired,
  assignableType: PropTypes.string.isRequired,
  mutateDataResource: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  emailInboxAssignableId: PropTypes.string.isRequired,
  assignable: PropTypes.instanceOf(Object).isRequired,
  emailInbox: PropTypes.instanceOf(Object).isRequired,
  destroyEmailInboxAssignable: PropTypes.func.isRequired
};

export default connect(null, { updatePrompt, destroyEmailInboxAssignable })(EmailInboxRow);
