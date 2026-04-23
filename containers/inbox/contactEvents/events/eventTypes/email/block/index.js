import root from "react-shadow";
import PropTypes from "prop-types";
import Parser from "html-react-parser";
import { useState, useMemo, useCallback } from "react";

import ReplyBox from "./replyBox";
import Replies from "./actions/replies";
import Actions from "./actions/actions";
import Attachments from "../attachments";
import Participants from "../participantList";
import PreviousEmails from "./actions/previousEmails";
import EmailSkeleton from "../../../../../../../components/skeletons/inbox/email";
import { buildParticipantObj, formatEmailBlockDate } from "../../../../../../../lib/resourceUtil/inbox";

// todo https://github.com/tinymce/tinymce/blob/ae21de31/src/core/main/ts/file/ImageScanner.ts
// todo test email that has no content and check all comps using body or subject

const Block = ({
  auth,
  email,
  online,
  openTag,
  loading,
  setOpenTag,
  openComment,
  contactEvent,
  setOpenComment,
  setShowReplies,
  emailParticipant,
  setShowPreviousEmails
}) => {
  const [openType, setOpenType] = useState();

  const participantObj = useMemo(() => {
    return buildParticipantObj(email.attributes.email_participant_ids, emailParticipant);
  }, [email.attributes.email_participant_ids, emailParticipant]);

  const closeReplyBox = useCallback(() => setOpenType(), []);

  return (
    <div className="conversation-message-wrapper main">
      <div className="conversation-message-head">
        <Participants participantObj={participantObj} subject={email.attributes.subject} />

        <div className="conversation-message-actions">
          {!loading && (
            <>
              <PreviousEmails
                email={email}
                emailParticipant={emailParticipant}
                setShowPreviousEmails={setShowPreviousEmails}
              />
              {!!email.attributes.nylas_id && (
                <div
                  className="conversation-reply-action"
                  onClick={() => setOpenType((state) => (state === "reply" ? undefined : "reply"))}
                >
                  <svg width="15" height="11" fill="none" viewBox="0 0 15 11" xmlns="http://www.w3.org/2000/svg">
                    <path
                      stroke="#71767B"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 1L0.5 5M0.5 5L4 9M0.5 5H8C12 5 14 6 14 10"
                    />
                  </svg>
                </div>
              )}
            </>
          )}
          <Actions
            email={email}
            openTag={openTag}
            loading={loading}
            setOpenTag={setOpenTag}
            openComment={openComment}
            setOpenType={setOpenType}
            contactEvent={contactEvent}
            setOpenComment={setOpenComment}
          />
        </div>

        <div className="conversation-message-date">{formatEmailBlockDate(email.attributes.date)}</div>
      </div>
      <div className="conversation-message-body">
        {loading ? (
          <EmailSkeleton />
        ) : (
          <root.div>
            <div>{Parser(email.attributes.body || "")}</div>
          </root.div>
        )}

        {!loading && <Replies email={email} setShowReplies={setShowReplies} emailParticipant={emailParticipant} />}
        <Attachments loading={loading} files={email.attributes.attached_files_data} />
      </div>
      {openType && (
        <ReplyBox
          auth={auth}
          email={email}
          key={openType}
          online={online}
          messageType={openType}
          closeReplyBox={closeReplyBox}
          participantObj={participantObj}
          contactEventId={contactEvent.id}
          emailAddress={contactEvent.attributes.sourceable_id}
          conversationId={contactEvent.attributes.conversation_id}
        />
      )}
    </div>
  );
};

Block.propTypes = {
  online: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  openTag: PropTypes.bool.isRequired,
  setOpenTag: PropTypes.func.isRequired,
  openComment: PropTypes.bool.isRequired,
  setShowReplies: PropTypes.func.isRequired,
  setOpenComment: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  email: PropTypes.instanceOf(Object).isRequired,
  setShowPreviousEmails: PropTypes.func.isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  emailParticipant: PropTypes.instanceOf(Object).isRequired
};

export default Block;
