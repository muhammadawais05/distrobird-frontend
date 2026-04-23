import PropTypes from "prop-types";
import { connect, useDispatch } from "react-redux";
import { useState, useCallback, useEffect } from "react";

import Nav from "./nav";
import Body from "./body";
import InboxSidebar from "./sidebars";
import InboxChange from "./inboxChange";
import DistroModal from "../../components/modal";
import { isEnterKeyEvent } from "../../lib/object";
import { CLEAR_INBOX } from "../../constants/inbox";
import Compose from "./contactEvents/events/editors/compose";

const InboxIndex = ({ auth, path, online, inboxes, openSlideout, selectedInbox, conversationsParams }) => {
  const dispatch = useDispatch();

  const [openComposeModal, setOpenComposeModal] = useState(false);

  const onOpenComposeModal = useCallback(() => setOpenComposeModal(true), []);

  const onCloseComposeModal = useCallback(() => setOpenComposeModal(false), []);

  // NOTE: Clean up store when navigating away. You don't want old data went revisting page.
  useEffect(() => {
    return () => {
      dispatch({ type: CLEAR_INBOX });
    };
  }, []);

  const renderComposeModal = () => {
    return (
      <DistroModal open={openComposeModal} closeModal={onCloseComposeModal} modalClass="create-macro-modal relay-modal">
        <header className="relay-modal-header">
          <div className="relay-modal-header-text">Compose Message</div>
          <div
            tabIndex={0}
            role="button"
            className="close-button"
            onClick={onCloseComposeModal}
            onKeyUp={(e) => isEnterKeyEvent(e) && onCloseComposeModal()}
          />
        </header>
        <div className="relay-modal-body conversation-content-wrapper input-group">
          <section className="conversation-content-input">
            <Compose auth={auth} online={online} afterSend={onCloseComposeModal} />
          </section>
        </div>
      </DistroModal>
    );
  };

  return (
    <>
      {renderComposeModal()}
      <InboxSidebar
        auth={auth}
        online={online}
        inboxes={inboxes}
        openSlideout={openSlideout}
        selectedInbox={selectedInbox}
      />
      <InboxChange selectedInbox={selectedInbox} auth={auth} />
      <section className={`dashboard-wrapper ${openSlideout ? "has-inline-slideout" : ""}`}>
        <Nav
          auth={auth}
          path={path}
          online={online}
          inboxes={inboxes}
          params={conversationsParams}
          selectedInbox={selectedInbox}
          onOpenComposeModal={onOpenComposeModal}
        />
        <Body
          auth={auth}
          online={online}
          openSlideout={openSlideout}
          onOpenComposeModal={onOpenComposeModal}
          conversationsParams={conversationsParams}
        />
      </section>
    </>
  );
};

InboxIndex.defaultProps = {
  selectedInbox: undefined
};

InboxIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  path: PropTypes.string.isRequired,
  openSlideout: PropTypes.bool.isRequired,
  selectedInbox: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  inboxes: PropTypes.instanceOf(Object).isRequired,
  conversationsParams: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({
  contactEvents: { openSlideout },
  inboxes: { inboxes, selectedInbox },
  conversations: { path, params: conversationsParams }
}) => {
  return {
    // Inboxes stuff
    inboxes,
    selectedInbox,
    // conversations stuff
    path,
    conversationsParams,
    // Events stuff
    openSlideout
  };
};

export default connect(mapStateToProps)(InboxIndex);
