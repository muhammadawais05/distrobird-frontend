import PropTypes from "prop-types";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { useEffect, useState, useCallback } from "react";

import getPath from "../../config/url";
import Image from "../../components/image";
import { doNothing } from "../../lib/object";
import DistroModal from "../../components/modal";
import infoImage from "../../public/images/info.svg";
import generalNotification from "../../lib/notifications/general";
import { removeInbox } from "../../reducers/inbox/inboxesReducer";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import usePubnubCallback from "../../components/hooks/pubnub/usePubnubCallback";

const InboxChange = ({ selectedInbox, auth }) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const [data, setData] = useState();
  const [openModal, setOpenModal] = useState(false);

  // NOTE: this code currently only runs on the inbox page but it might be moved to run on every page
  const isInboxPath = useCallback(() => router.pathname === getPath("inboxPath").href, [router.pathname]);

  const showAdditionToastr = useCallback(() => {
    dispatch(
      openToastr(
        generalNotification({
          resource: "emailInboxes",
          actionKey: "inbox-added",
          notificationText: `You've been assigned a new inbox. ${isInboxPath() ? "Please refresh the page." : ""} `
        })
      )
    );
  }, [dispatch, isInboxPath]);

  const showRemovalToastr = useCallback(() => {
    dispatch(
      openToastr(
        generalNotification({
          resource: "emailInboxes",
          actionKey: "inbox-removed",
          notificationText: `You've been removed from an inbox`
        })
      )
    );
  }, [dispatch]);

  usePubnubCallback({
    callback: setData,
    callbackKey: `${auth.member?.attributes?.channel_name}-inbox-changed`
  });

  useEffect(() => {
    if (data !== undefined) {
      setData();

      if (data.action === "inbox-added") {
        showAdditionToastr();
      } else {
        showRemovalToastr();

        if (isInboxPath()) {
          if (
            selectedInbox?.type === "for_assigned_conversations" ||
            selectedInbox?.type === "for_mentioned_conversations" ||
            // NOTE: checking category here since it's possible for conversations from a different inbox for the same assignable to be on the page
            (selectedInbox?.type === "for_source_conversations" &&
              selectedInbox?.category === data.payload.category &&
              selectedInbox?.categoryId?.toString() === data.payload.category_pk.toString())
          ) {
            setOpenModal(true);
          } else {
            dispatch(removeInbox(data.payload));
          }
        }
      }
    }
  }, [data, dispatch, isInboxPath, selectedInbox, showAdditionToastr, showRemovalToastr]);

  const onReload = () => window.location.reload();

  return (
    <DistroModal open={openModal} closeModal={doNothing} modalClassName="create-group-modal relay-modal">
      <div className="create-group-modal relay-modal">
        <header className="relay-modal-header">
          <div className="relay-modal-header-text has-icon">
            <div className="prompt-tolltip-margin qtip tip-bottom" data-tip="Delete">
              <Image className="info-icon" src={infoImage} alt="icon" />
            </div>
            Oh Snap!
          </div>
        </header>
        <div className="relay-modal-body form-body">
          <p>One of your inboxes has been reassigned, please refresh to continue</p>
        </div>
        <footer className="relay-modal-footer">
          <button className="button is-black" type="button" onClick={onReload}>
            Refresh
          </button>
        </footer>
      </div>
    </DistroModal>
  );
};

InboxChange.defaultProps = {
  selectedInbox: undefined
};

InboxChange.propTypes = {
  selectedInbox: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default InboxChange;
