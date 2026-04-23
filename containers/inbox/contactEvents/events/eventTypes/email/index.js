import PropTypes from "prop-types";
import { connect, useDispatch } from "react-redux";
import { useRef, useState, useCallback, useMemo } from "react";

import ExpandedRow from "./expandedRow";
import CollapsedRow from "./collapsedRow";
import ConversationLabel from "./conversationLabel";
import { combineResourceObjects } from "../../../../../../lib/object";
import showContactEvent from "../../../../../../actions/contactEvents/showContactEvent";
import { updateContactEvents } from "../../../../../../reducers/inbox/contactEventsReducer";

const scrollIntoView = (ref) => {
  setTimeout(() => ref.current.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
};

const Component = ({
  tag,
  auth,
  email,
  online,
  threads,
  isCollapsed,
  contactEvent,
  tagSuggestions,
  contactEventTag,
  emailParticipant,
  shouldDisplayTime,
  setCollapsedState,
  lastContactEventId,
  conversationsContactEvent
}) => {
  const ref = useRef();

  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [openTag, setOpenTag] = useState(false);
  const [openComment, setOpenComment] = useState(false);

  const [showReplies, setShowReplies] = useState(false);
  const [showPreviousEmails, setShowPreviousEmails] = useState(false);

  const event = email[contactEvent.attributes.eventable_id];

  const setIsCollapsed = useCallback(() => {
    setCollapsedState((state) => ({
      ...state,
      [contactEvent.id]: state[contactEvent.id] === undefined ? false : !state[contactEvent.id]
    }));
  }, [setCollapsedState, contactEvent.id]);

  const onExpand = useCallback(() => {
    // Dont refetch if we already have the data
    if (event.attributes.body !== undefined) {
      setIsCollapsed();
      scrollIntoView(ref);
    } else {
      setLoading(true);
      setIsCollapsed(); // NOTE: This must happen after loading is set to true
      dispatch(showContactEvent({ id: contactEvent.id, type: "for_show_email" }))
        .then((res) => {
          dispatch(
            updateContactEvents({
              email: combineResourceObjects({ [event.id]: event }, { [event.id]: Object.values(res.email)[0] })
            })
          );
          setLoading(false);
          scrollIntoView(ref);
        })
        .catch();
    }
  }, [event, setIsCollapsed, contactEvent.id, dispatch]);

  // NOTE: emails in the timeline are initially fetched without the body and can't be rendered fully in a thread
  // NOTE: until the user requests for the thread messages. So skip emails that don't have the body key
  const previousEmails = useMemo(() => {
    if (isCollapsed || !showPreviousEmails || !event?.attributes?.thread_id) return [];

    let diff;
    const ary = [];
    const threadAry = threads[event.attributes.thread_id];
    for (let i = 0, len = threadAry.length; i < len; i += 1) {
      diff = event.attributes.previous_emails_count - email[threadAry[i]].attributes.previous_emails_count;

      if (diff > 0 && email[threadAry[i]].attributes.body !== undefined) ary.push(email[threadAry[i]]);
      if (diff === 1) break;
    }
    return ary;
  }, [
    email,
    threads,
    isCollapsed,
    showPreviousEmails,
    event?.attributes?.thread_id,
    event?.attributes?.previous_emails_count
  ]);

  // NOTE: emails in the timeline are initially fetched without the body and can't be rendered fully in a thread
  // NOTE: until the user requests for the thread messages. So skip emails that don't have the body key
  const replies = useMemo(() => {
    if (isCollapsed || !showReplies || !event?.attributes?.thread_id) return [];

    let diff;
    const ary = [];
    const threadAry = threads[event.attributes.thread_id];
    for (let i = threadAry.length - 1; i >= 0; i -= 1) {
      diff = email[threadAry[i]].attributes.previous_emails_count > event.attributes.previous_emails_count;

      if (diff > 0 && email[threadAry[i]].attributes.body !== undefined) ary.push(email[threadAry[i]]);
      if (diff === 1) break;
    }
    return ary;
  }, [
    email,
    threads,
    isCollapsed,
    showReplies,
    event?.attributes?.thread_id,
    event?.attributes?.previous_emails_count
  ]);

  // NOTE: we do expect that the event exists
  if (!event) return null;

  return (
    <div className="conversation-content-block" ref={ref}>
      <ConversationLabel
        auth={auth}
        email={event}
        contactEvent={contactEvent}
        emailParticipant={emailParticipant}
        shouldDisplayTime={shouldDisplayTime}
      />
      {isCollapsed ? (
        <CollapsedRow
          tag={tag}
          auth={auth}
          email={event}
          online={online}
          openTag={openTag}
          onExpand={onExpand}
          setOpenTag={setOpenTag}
          openComment={openComment}
          contactEvent={contactEvent}
          setOpenComment={setOpenComment}
          tagSuggestions={tagSuggestions}
          contactEventTag={contactEventTag}
          lastContactEvent={conversationsContactEvent[lastContactEventId]}
        />
      ) : (
        <ExpandedRow
          tag={tag}
          auth={auth}
          email={event}
          online={online}
          loading={loading}
          openTag={openTag}
          replies={replies}
          openComment={openComment}
          contactEvent={contactEvent}
          setShowReplies={setShowReplies}
          previousEmails={previousEmails}
          setIsCollapsed={setIsCollapsed}
          setOpenComment={setOpenComment}
          tagSuggestions={tagSuggestions}
          contactEventTag={contactEventTag}
          emailParticipant={emailParticipant}
          setShowPreviousEmails={setShowPreviousEmails}
          // TODO verify later... I believe i dont need conversation to figure out the contactable.. can you contact event .. should be the same
          lastContactEvent={conversationsContactEvent[lastContactEventId]}
        />
      )}
    </div>
  );
};

Component.defaultProps = {
  tag: undefined,
  threads: undefined,
  contactEventTag: undefined
};

Component.propTypes = {
  tag: PropTypes.instanceOf(Object),
  online: PropTypes.bool.isRequired,
  threads: PropTypes.instanceOf(Object),
  isCollapsed: PropTypes.bool.isRequired,
  shouldDisplayTime: PropTypes.bool.isRequired,
  setCollapsedState: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  contactEventTag: PropTypes.instanceOf(Object),
  email: PropTypes.instanceOf(Object).isRequired,
  lastContactEventId: PropTypes.number.isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired,
  tagSuggestions: PropTypes.instanceOf(Array).isRequired,
  emailParticipant: PropTypes.instanceOf(Object).isRequired,
  conversationsContactEvent: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({
  conversations: { contact_event: conversationsContactEvent },
  contactEvents: { tag, email, threads, contact_event_tag: contactEventTag, email_participant: emailParticipant }
}) => {
  return {
    tag,
    email,
    threads,
    contactEventTag,
    emailParticipant,
    conversationsContactEvent
  };
};

export default connect(mapStateToProps)(Component);
