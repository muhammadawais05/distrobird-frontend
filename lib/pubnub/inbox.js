import handleMentions from "./mentions";
import { TYPERS } from "../../constants/inbox";
import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import { addPubnubCallback } from "../../actions/pubNub/updatePubnubCallbacks";

const dispatch = (func) => window[DISTROBIRD_REDUX_STORE].dispatch(func);

const newEventActions = ["new-events", "new-events-mentioned", "add-conversations", "add-conversations-mentioned"];

const handleInbox = (message, channel) => {
  const { action, type, payload } = message;

  if (newEventActions.includes(action)) {
    dispatch(addPubnubCallback("message", `${channel}-new-events`, { action, payload }));
  } else if (type === TYPERS) {
    dispatch(addPubnubCallback("message", `${channel}-${type}`, message));
  } else if (type === "comments" || type === "reactions") {
    dispatch(addPubnubCallback("message", `${channel}-comments-${payload.contact_event_id}`, message));
  } else if (type === "mentions") {
    handleMentions(message);
  } else if (type === "conversation-member-statuses") {
    dispatch(addPubnubCallback("message", `${channel}-conversation-member-statuses`, message));
  } else if (type === "conversations") {
    dispatch(addPubnubCallback("message", `${channel}-${type}-${action}`, message));
  }
};

export default handleInbox;
