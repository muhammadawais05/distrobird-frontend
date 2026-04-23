// import React, {
//   useRef,
//   useMemo,
//   useState,
//   useEffect,
//   useCallback
// } from "react";
// import dayjs from "dayjs";
// import PropTypes from "prop-types";
// import { connect } from "react-redux";
// import advancedFormat from "dayjs/plugin/advancedFormat";

// import ContactEvent from "./contactEvent";
// import {
//   insertContactEventData,
//   setContactEventLoadingFalse
// } from "../../../../lib/resourceUtil/inbox";
// import getPath from "../../../../config/url";
// import { getTags } from "../../../../actions/tags";
// import updateContactEvents, {
//   replaceContactEvents
// } from "../../../../actions/inbox/updateContactEvents";
// import { updateStoreMembers } from "../../../../actions/members";
// import { stringifyUrlAndParams } from "../../../../lib/object";
// const { default: Image } = require("../../../../components/image");
// import emptyInboxImage from "../../../../public/images/inbox-empty.png";
// import EventSkeleton from "../../../../components/skeletons/inbox/event";
// import InfiniteVirtuoso from "../../../../components/infiniteLoader/inbox";

// import updateConversations from "../../../../actions/inbox/updateConversations";
// import showConversationEvents from "../../../../actions/conversations/showConversationEvents";

// dayjs.extend(advancedFormat);

// const Component = ({
//   auth,
//   path,
//   params,
//   online,
//   loading,
//   getTags,
//   cursorEnd,
//   cursorStart,
//   updateStoreMembers,
//   contactEvents,
//   conversationId,
//   showConversationEvents,
//   lastContactEventId,
//   onOpenComposeModal,
//   updateConversations,
//   updateContactEvents,
//   replaceContactEvents
// }) => {
//   const infiniteLoaderRef = useRef();
//   const [collapsedState, setCollapsedState] = useState({});
//   const [tagSuggestions, setTagSuggestions] = useState([]);

//   const contactEventIds = useMemo(() => Object.keys(contactEvents), [
//     contactEvents
//   ]);

//   useEffect(() => {
//     if (!online || !auth.organization?.id || !conversationId) return;

//     const newPath = getPath("tagsPath", {
//       organization_id: auth.organization.id
//     }).as;

//     const tagsUrl = stringifyUrlAndParams(newPath, {
//       per_page: 10,
//       tag_type: "message",
//       type: "for_like_name"
//     });

//     getTags(tagsUrl, false).then((response) => {
//       let newSuggestions = [];
//       if (response.data.data) {
//         newSuggestions = response.data.data.map((item) => ({
//           id: item.id,
//           name: item.attributes.display_name || item.attributes.name
//         }));
//       }
//       setTagSuggestions(newSuggestions);
//     });
//   }, [online, auth.organization?.id, getTags, conversationId]);

//   // NOTE: if a new conversation is selected, wipe previous tracked collapsed state
//   useEffect(() => {
//     if (conversationId) setCollapsedState({});
//   }, [conversationId]);

//   const loadMore = useCallback(
//     (position) => {
//       console.log("position cursor start", position);

//       if (loading) return;

//       console.log("position 2222", position);

//       const newPath = getPath("conversationEventsPath", {
//         id: conversationId,
//         organization_id: auth.organization.id
//       }).as;

//       const newParams = {
//         ...params,
//         direction: position === "top" ? "oldest" : "newest",
//         cursor: position === "top" ? cursorStart : cursorEnd
//       };

//       replaceContactEvents({ loading: true, params: newParams });

//       const url = stringifyUrlAndParams(newPath, newParams);
//       // TODO move other calls like this into the if check
//       showConversationEvents(url)
//         .then((res) => {
//           console.log("loadmore contact events", res);
//           const resLength = insertContactEventData(
//             res,
//             position,
//             updateConversations,
//             updateContactEvents,
//             updateStoreMembers,
//             contactEventIds,
//             contactEvents,
//             replaceContactEvents
//           );

//           if (position === "top" && resLength) {
//             infiniteLoaderRef.current.scrollToIndex({
//               align: "start",
//               index: resLength
//             });
//           }
//         })
//         .catch(() => {
//           // todo I might not need this since the events dont happen anymore
//           setContactEventLoadingFalse(updateContactEvents);
//         });
//     },
//     [
//       params,
//       loading,
//       cursorEnd,
//       cursorStart,
//       contactEvents,
//       updateStoreMembers,
//       conversationId,
//       contactEventIds,
//       showConversationEvents,
//       updateContactEvents,
//       updateConversations,
//       replaceContactEvents,
//       auth.organization?.id
//     ]
//   );

//   const renderSkeleton = useCallback((rows = 5) => {
//     return <EventSkeleton rows={rows} />;
//   }, []);

//   const renderLoadingIndicator = useCallback(() => {
//     return (
//       <div className="conversation-loader-wrapper">
//         <p>Fetching conversation...</p>
//       </div>
//     );
//   }, []);

// const renderNoEvents = useCallback(() => {
//   return (
//     <section className="illustration-wrapper">
//       <Image alt="" className="empty-state-illustration" src={emptyInboxImage} />
//       <h3 className="empty-state-header">No conversation</h3>
//       <div className="empty-state-button-wrapper">
//         <button type="button" className="button is-link" onClick={onOpenComposeModal}>
//           Compose message
//         </button>
//       </div>
//     </section>
//   );
// }, [onOpenComposeModal]);

//   const renderEventRow = useCallback(
//     (index) => {
//       const contactEvent = contactEvents[contactEventIds[index]];
//       const previousContactEvent =
//         index === 0 ? undefined : contactEvents[contactEventIds[index - 1]];
//       const nextContactEvent =
//         contactEventIds.length - 1 === index
//           ? undefined
//           : contactEvents[contactEventIds[index + 1]];
//       return (
//         <ContactEvent
//           auth={auth}
//           path={path}
//           index={index}
//           params={params}
//           online={online}
//           key={contactEvent.id}
//           contactEvent={contactEvent}
//           tagSuggestions={tagSuggestions}
//           nextContactEvent={nextContactEvent}
//           setCollapsedState={setCollapsedState}
//           lastContactEventId={lastContactEventId}
//           previousContactEvent={previousContactEvent}
//           isCollapsed={collapsedState[contactEvent.id]}
//         />
//       );
//     },
//     [
//       auth,
//       path,
//       online,
//       params,
//       contactEvents,
//       collapsedState,
//       tagSuggestions,
//       contactEventIds,
//       lastContactEventId
//     ]
//   );

//   // TODO: likely move out
//   // NOTE: updates here should affect the skeleton too
//   const getItemStyles = useCallback(
//     (data) => ({
//       paddingLeft: "2rem",
//       paddingRight: "2.4rem",
//       paddingTop: data["data-index"] === 0 ? "2.4rem" : undefined,
//       paddingBottom:
//         data["data-index"] === contactEventIds.length - 1 ? "8rem" : undefined
//     }),
//     [contactEventIds.length]
//   );

//   // todo I can set cursorstart to null if the results that come back are less than what I request
//   return (
//     <section className="conversation-content-section">
//       <InfiniteVirtuoso
//         alignToBottom
//         loading={loading}
//         loadMore={loadMore}
//         skeleton={renderSkeleton}
//         contentIds={contactEventIds}
//         getItemStyles={getItemStyles}
//         loaderRef={infiniteLoaderRef}
//         renderContentRow={renderEventRow}
//         noContentRenderer={renderNoEvents}
//         isReachingEnd={cursorEnd === null}
//         isReachingStart={cursorStart === null}
//         loadingIndicator={renderLoadingIndicator}
//         initialTopMostItemIndex={
//           contactEventIds.length ? contactEventIds.length - 1 : 0
//         }
//         position={params.direction === "oldest" ? "top" : "bottom"}
//       />
//     </section>
//   );
// };

// Component.defaultProps = {
//   cursorEnd: undefined,
//   cursorStart: undefined,
//   conversationId: undefined,
//   lastContactEventId: undefined
// };

// Component.propTypes = {
//   cursorEnd: PropTypes.string,
//   cursorStart: PropTypes.string,
//   conversationId: PropTypes.string,
//   online: PropTypes.bool.isRequired,
//   path: PropTypes.string.isRequired,
//   loading: PropTypes.bool.isRequired,
//   lastContactEventId: PropTypes.number,
//   updateStoreMembers: PropTypes.func.isRequired,
//   showConversationEvents: PropTypes.func.isRequired,
//   auth: PropTypes.instanceOf(Object).isRequired,
//   onOpenComposeModal: PropTypes.func.isRequired,
//   updateConversations: PropTypes.func.isRequired,
//   updateContactEvents: PropTypes.func.isRequired,
//   replaceContactEvents: PropTypes.func.isRequired,
//   params: PropTypes.instanceOf(Object).isRequired,
//   contactEvents: PropTypes.instanceOf(Object).isRequired
// };

// export default connect(null, {
//   getTags,
//   updateStoreMembers,
//   showConversationEvents,
//   updateConversations,
//   updateContactEvents,
//   replaceContactEvents
// })(Component);
