import dayjs from "dayjs";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import advancedFormat from "dayjs/plugin/advancedFormat";
import useInfiniteScroll from "react-easy-infinite-scroll-hook";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Footer from "./footer";
import NoEvents from "./noEvents";
import UnreadCount from "./unreadCount";
import ContactEvent from "./contactEvent";
// import LimitReached from "./limitReached";
import getPath from "../../../../config/url";
import getModel from "../../../../config/modelMap";
import { getTags } from "../../../../actions/tags";
import { sortByEventAtAsc } from "../../../../lib/sorts";
import { stringifyUrlAndParams } from "../../../../lib/object";
import useIsClient from "../../../../components/hooks/useIsClient";
import EventSkeleton from "../../../../components/skeletons/inbox/event";
import { setContactEventLoadingFalse } from "../../../../lib/resourceUtil/inbox";
import { replaceContactEvents } from "../../../../reducers/inbox/contactEventsReducer";
import showConversationEvents from "../../../../actions/conversations/showConversationEvents";
import useLiteHandleContactEventData from "../../../../components/hooks/inbox/contactEvents/useLiteHandleContactEventData";

dayjs.extend(advancedFormat);

const Events = ({
  auth,
  path,
  params,
  online,
  loading,
  cursorEnd,
  cursorStart,
  contactable,
  // limitDate,
  // limitReached,
  contactEvents,
  onOpenComposeModal,
  selectedConversation
}) => {
  const dispatch = useDispatch();

  const isClient = useIsClient();

  const lastContactEventSms = useRef();
  const lastContactEventEmail = useRef();

  const selectedConversationId = selectedConversation?.id;

  const [collapsedState, setCollapsedState] = useState({});
  const [tagSuggestions, setTagSuggestions] = useState([]);
  const [isActionsBarOpen, setIsActionsBarOpen] = useState(true);

  const contactEventIds = useMemo(
    () =>
      Object.values(contactEvents)
        .sort(sortByEventAtAsc)
        .map((v) => v.id),
    [contactEvents]
  );

  // NOTE: if a new conversation is selected, wipe previous tracked collapsed state
  useEffect(() => {
    if (selectedConversationId) setCollapsedState({});
  }, [selectedConversationId]);

  useEffect(() => {
    if (!online || !auth.organization?.id || !selectedConversationId) return;

    const newPath = getPath("tagsPath", {
      organization_id: auth.organization.id
    }).as;

    const tagsUrl = stringifyUrlAndParams(newPath, {
      per_page: 10,
      tag_type: "message",
      type: "for_like_name"
    });

    dispatch(getTags(tagsUrl, false)).then((response) => {
      let newSuggestions = [];
      if (response.data.data) {
        newSuggestions = response.data.data.map((item) => ({
          id: item.id,
          name: item.attributes.display_name || item.attributes.name
        }));
      }
      setTagSuggestions(newSuggestions);
    });
  }, [online, auth.organization?.id, dispatch, selectedConversationId]);

  const { onLiteContactEventData } = useLiteHandleContactEventData({
    contactEvents,
    contactEventIds,
    selectedConversationId
  });

  const loadMore = useCallback(
    (newDirection) => {
      console.log("newDirection", newDirection, loading);

      if (loading) return undefined;

      console.log("newDirection 2222", newDirection);

      const newPath = getPath("conversationEventsPath", {
        id: selectedConversationId,
        organization_id: auth.organization.id
      }).as;

      const lastContactEventId =
        newDirection === "oldest" ? contactEventIds[0] : contactEventIds[contactEventIds.length - 1];

      const newParams = {
        ...params,
        direction: newDirection,
        cursor: lastContactEventId,
        date_cursor: contactEvents[lastContactEventId].attributes.event_at
      };

      dispatch(replaceContactEvents({ loading: true, params: newParams }));

      const url = stringifyUrlAndParams(newPath, newParams);

      // TODO move other calls like this into the if check
      return dispatch(showConversationEvents(url))
        .then((response) => {
          onLiteContactEventData([{ response, direction: newDirection }, selectedConversationId]);
        })
        .catch(() => {
          // todo I might not need this since the events dont happen anymore
          setContactEventLoadingFalse();
        });
    },
    [
      params,
      loading,
      dispatch,
      contactEvents,
      contactEventIds,
      auth.organization?.id,
      onLiteContactEventData,
      selectedConversationId
    ]
  );

  const renderLoadingIndicator = useCallback(() => {
    return (
      <div className={`conversation-loader-wrapper${params.direction === "newest" ? " bottom" : ""}`}>
        <p>Fetching conversation...</p>
      </div>
    );
  }, [params.direction]);

  const renderEventRow = useCallback(
    (index) => {
      const contactEvent = contactEvents[contactEventIds[index]];
      const previousContactEvent = index === 0 ? undefined : contactEvents[contactEventIds[index - 1]];
      const nextContactEvent =
        contactEventIds.length - 1 === index ? undefined : contactEvents[contactEventIds[index + 1]];

      if (getModel("sms") === contactEvent.attributes.eventable_type) lastContactEventSms.current = contactEvent;
      else if (getModel("email") === contactEvent.attributes.eventable_type)
        lastContactEventEmail.current = contactEvent;

      return (
        <ContactEvent
          auth={auth}
          path={path}
          params={params}
          online={online}
          key={contactEvent.id}
          contactEvent={contactEvent}
          tagSuggestions={tagSuggestions}
          nextContactEvent={nextContactEvent}
          setCollapsedState={setCollapsedState}
          previousContactEvent={previousContactEvent}
          isCollapsed={collapsedState[contactEvent.id]}
          selectedConversationId={selectedConversationId}
          lastContactEventId={selectedConversation.attributes.last_contact_event_id}
        />
      );
    },
    [
      auth,
      path,
      params,
      online,
      contactEvents,
      tagSuggestions,
      collapsedState,
      contactEventIds,
      selectedConversationId,
      selectedConversation?.attributes?.last_contact_event_id
    ]
  );

  const next = useCallback((direction) => loadMore(direction === "up" ? "oldest" : "newest"), [loadMore]);

  const ref = useInfiniteScroll({
    next,
    scrollThreshold: "20px",
    reverse: { column: true },
    rowCount: contactEventIds.length,
    hasMore: { up: !loading && cursorStart !== null, down: !loading && cursorEnd !== null }
  });

  const noEvents = !contactEventIds.length && !loading;

  const renderSkeleton = useCallback((rows = 2) => <EventSkeleton rows={rows} />, []);

  const renderView = () => {
    return noEvents ? (
      <NoEvents onOpenComposeModal={onOpenComposeModal} />
    ) : (
      <>
        {params.direction === "oldest" && loading && renderLoadingIndicator()}
        {contactEventIds.map((_, index) => renderEventRow(index))}
        {params.direction === "newest" && loading && renderLoadingIndicator()}
        <UnreadCount selectedConversationId={selectedConversationId} />
        <Footer
          auth={auth}
          online={online}
          contactable={contactable}
          setIsActionsBarOpen={setIsActionsBarOpen}
          selectedConversation={selectedConversation}
          lastContactEventSms={lastContactEventSms.current}
          lastContactEventEmail={lastContactEventEmail.current}
        />
      </>
    );
  };

  return (
    <div
      ref={ref}
      style={{
        height: "100%",
        display: "flex",
        overflowY: "auto",
        flexDirection: "column-reverse"
      }}
    >
      <section className={`conversation-content-section${!noEvents && isActionsBarOpen ? " bt-space" : ""}`}>
        <div>{!isClient || (loading && !contactEventIds.length) ? renderSkeleton() : renderView()}</div>
      </section>
    </div>
  );
};

Events.defaultProps = {
  // limitDate: undefined,
  cursorEnd: undefined,
  cursorStart: undefined,
  contactable: undefined,
  selectedConversation: null
};

Events.propTypes = {
  cursorEnd: PropTypes.string,
  cursorStart: PropTypes.string,
  online: PropTypes.bool.isRequired,
  path: PropTypes.string.isRequired,
  loading: PropTypes.bool.isRequired,
  // limitDate: PropTypes.string,
  // limitReached: PropTypes.bool.isRequired,
  contactable: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  onOpenComposeModal: PropTypes.func.isRequired,
  params: PropTypes.instanceOf(Object).isRequired,
  selectedConversation: PropTypes.instanceOf(Object),
  contactEvents: PropTypes.instanceOf(Object).isRequired
};

export default Events;
