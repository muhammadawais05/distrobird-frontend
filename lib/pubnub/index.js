import PubNub from "pubnub";

import handleCalls from "./calls";
import handleTasks from "./tasks";
import handleRoles from "./roles";
import handleInbox from "./inbox";
import CREDS from "../../config/creds";
import handleBalance from "./balances";
import handleLicenses from "./licenses";
import handleCampaigns from "./campaigns";
import { TYPERS } from "../../constants/inbox";
import handleEmailInboxes from "./emailInboxes";
import handleNumberOrders from "./numberOrders";
import handleMemberStatuses from "./memberStatuses";
import handleFormSubmissions from "./formSubmissions";
import setPubNub from "../../actions/pubNub/setPubNub";
import handlePlatformSubscriptions from "./platformSubscriptions";

const inboxTypes = [
  TYPERS,
  "comments",
  "mentions",
  "reactions",
  "conversations",
  "contact-events",
  "conversation-member-statuses"
];

const getPubnubClient = () => window.DISTROBIRD_REDUX_STORE.getState().pubNub.pubNub;

const listener = {
  message: ({ message, channel }) => {
    const { type } = message;

    if (type === "calls") {
      handleCalls(message);
    } else if (type === "roles") {
      handleRoles(message);
    } else if (type === "campaigns") {
      handleCampaigns(message);
    } else if (type === "licenses") {
      handleLicenses(message);
    } else if (type === "number-orders") {
      handleNumberOrders(message);
    } else if (type === "tasks") {
      handleTasks(message, channel);
    } else if (type === "form-submissions") {
      handleFormSubmissions(message);
    } else if (type === "platform-subscriptions") {
      handlePlatformSubscriptions(message);
    } else if (type === "member-statuses") {
      handleMemberStatuses(message);
    } else if (type === "balance") {
      handleBalance(message);
    } else if (type === "email-inboxes") {
      handleEmailInboxes(message, channel);
    } else if (inboxTypes.includes(type)) {
      handleInbox(message, channel);
    }
  }
};

const clearPubNub = (stop = false) => {
  const pubnub = getPubnubClient();
  pubnub?.removeListener(listener);
  pubnub?.unsubscribeAll();
  if (stop) pubnub?.stop();
  return pubnub;
};

const createPubNub = (uuid, channels) => {
  if (channels.length) {
    let newPubnub;
    let pubnub = clearPubNub();

    if (!pubnub) {
      newPubnub = new PubNub({
        uuid,
        ssl: true,
        restore: true,
        publishKey: CREDS[process.env.NEXT_PUBLIC_STAGE].pubNub.publishKey,
        subscribeKey: CREDS[process.env.NEXT_PUBLIC_STAGE].pubNub.subscribeKey
      });
    }

    pubnub = newPubnub || pubnub;
    pubnub.addListener(listener); // NOTE: pubnub recommends doing this before subscribing
    pubnub.subscribe({ channels });
    if (newPubnub) window.DISTROBIRD_REDUX_STORE.dispatch(setPubNub(newPubnub));
  }
};

export { clearPubNub, createPubNub };
