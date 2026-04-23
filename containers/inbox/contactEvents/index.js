import PropTypes from "prop-types";
import { connect, useDispatch } from "react-redux";

import Header from "./header";
import Events from "./events";
// import Stats from "./stats";
import { replaceContactEvents } from "../../../reducers/inbox/contactEventsReducer";

const ContactEvents = ({
  auth,
  path,
  online,
  params,
  loading,
  cursorEnd,
  showStats,
  cursorStart,
  contactable,
  // limitDate,
  // limitReached,
  openSlideout,
  contactEvents,
  onOpenComposeModal,
  selectedConversation
}) => {
  const dispatch = useDispatch();

  const onToggleSlideout = () => dispatch(replaceContactEvents({ tabName: "About", openSlideout: !openSlideout }));

  return (
    <>
      <section className="conversation-content-wrapper">
        <Header
          auth={auth}
          path={path}
          online={online}
          params={params}
          showStats={showStats}
          selectedConversation={selectedConversation}
        />
        {/* {showStats && <Stats />} */}

        <Events
          auth={auth}
          path={path}
          params={params}
          online={online}
          loading={loading}
          cursorEnd={cursorEnd}
          cursorStart={cursorStart}
          contactable={contactable}
          // limitDate={limitDate}
          // limitReached={limitReached}
          contactEvents={contactEvents}
          onOpenComposeModal={onOpenComposeModal}
          selectedConversation={selectedConversation}
        />
      </section>

      {selectedConversation && (
        <div onClick={onToggleSlideout} className={`slideout-handle ${openSlideout ? "for-opened" : ""}`} />
      )}
    </>
  );
};

ContactEvents.defaultProps = {
  // limitDate: undefined,
  cursorEnd: undefined,
  cursorStart: undefined,
  contactable: undefined,
  selectedConversation: null
};

ContactEvents.propTypes = {
  cursorEnd: PropTypes.string,
  cursorStart: PropTypes.string,
  online: PropTypes.bool.isRequired,
  path: PropTypes.string.isRequired,
  loading: PropTypes.bool.isRequired,
  showStats: PropTypes.bool.isRequired,
  openSlideout: PropTypes.bool.isRequired,
  // limitDate: PropTypes.string,
  // limitReached: PropTypes.bool.isRequired,
  contactable: PropTypes.instanceOf(Object),
  onOpenComposeModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  params: PropTypes.instanceOf(Object).isRequired,
  selectedConversation: PropTypes.instanceOf(Object),
  contactEvents: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({
  contactEvents: {
    path,
    params,
    loading,
    showStats,
    cursorEnd,
    cursorStart,
    // limitDate,
    // limitReached,
    contact_event: contactEvents
  }
}) => {
  return {
    // Events stuff
    path,
    params,
    loading,
    showStats,
    cursorEnd,
    cursorStart,
    // limitDate,
    // limitReached,
    contactEvents
  };
};

export default connect(mapStateToProps)(ContactEvents);
