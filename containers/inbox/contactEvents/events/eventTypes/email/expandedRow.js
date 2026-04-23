import PropTypes from "prop-types";

import Block from "./block/index";
import Tags from "../sections/tags";
import Replies from "./threads/replies";
// import ThreadOptions from "./threadOptions";
import Comments from "../sections/comments";
import PreviousEmails from "./threads/previousEmails";
import TypingDisplay from "../sections/typingDisplay";
import LinkSkeleton from "../../../../../../components/skeletons/inbox/line";

const Component = ({
  tag,
  auth,
  email,
  online,
  loading,
  openTag,
  replies,
  setOpenTag,
  openComment,
  contactEvent,
  previousEmails,
  setIsCollapsed,
  setOpenComment,
  tagSuggestions,
  setShowReplies,
  contactEventTag,
  lastContactEvent,
  emailParticipant,
  setShowPreviousEmails
}) => {
  return (
    <>
      <div className="conversation-content">
        <div onClick={setIsCollapsed} className="conversation-content-head">
          <div className="conversation-subject-wrapper">{email.attributes.subject}</div>
          {loading ? (
            <LinkSkeleton width={30} />
          ) : (
            <>
              <TypingDisplay contactEventId={contactEvent.id} />
              {/* <ThreadOptions auth={auth} online={online} /> */}
            </>
          )}
        </div>
        <div className="conversation-content-body">
          {previousEmails.length > 0 && <PreviousEmails emails={previousEmails} emailParticipant={emailParticipant} />}
          <Block
            auth={auth}
            email={email}
            online={online}
            openTag={openTag}
            loading={loading}
            setOpenTag={setOpenTag}
            openComment={openComment}
            contactEvent={contactEvent}
            setOpenComment={setOpenComment}
            setShowReplies={setShowReplies}
            emailParticipant={emailParticipant}
            setShowPreviousEmails={setShowPreviousEmails}
          />
          {replies.length > 0 && <Replies emails={replies} emailParticipant={emailParticipant} />}
        </div>
      </div>
      <Tags
        tag={tag}
        auth={auth}
        online={online}
        openTag={openTag}
        contactEvent={contactEvent}
        tagSuggestions={tagSuggestions}
        contactEventTag={contactEventTag}
        lastContactEvent={lastContactEvent}
      />
      <Comments
        auth={auth}
        online={online}
        openComment={openComment}
        contactEvent={contactEvent}
        setOpenComment={setOpenComment}
      />
    </>
  );
};

Component.defaultProps = {
  tag: undefined,
  contactEventTag: undefined
};

Component.propTypes = {
  tag: PropTypes.instanceOf(Object),
  online: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  openTag: PropTypes.bool.isRequired,
  setOpenTag: PropTypes.func.isRequired,
  openComment: PropTypes.bool.isRequired,
  setOpenComment: PropTypes.func.isRequired,
  setIsCollapsed: PropTypes.func.isRequired,
  setShowReplies: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  contactEventTag: PropTypes.instanceOf(Object),
  email: PropTypes.instanceOf(Object).isRequired,
  replies: PropTypes.instanceOf(Array).isRequired,
  setShowPreviousEmails: PropTypes.func.isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  previousEmails: PropTypes.instanceOf(Array).isRequired,
  tagSuggestions: PropTypes.instanceOf(Array).isRequired,
  lastContactEvent: PropTypes.instanceOf(Object).isRequired,
  emailParticipant: PropTypes.instanceOf(Object).isRequired
};

export default Component;
