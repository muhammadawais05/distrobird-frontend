import { combineReducers } from "@reduxjs/toolkit";

import getDefaultState from "./defaultState";
import callReducer from "./call/callReducer";
import authReducer from "./auth/authReducer";
import taskReducer from "./tasks/taskReducer";
import balanceReducer from "./balanceReducer";
import errorReducer from "./error/errorReducer";
import replayReducer from "./replay/replayReducer";
import pubNubReducer from "./pubNub/pubNubReducer";
import promptReducer from "./prompt/promptReducer";
import onlineReducer from "./online/onlineReducer";
import { CLEAR_WORSKPACE } from "../constants/auth";
import inboxesReducer from "./inbox/inboxesReducer";
import dialerReducer from "./call/dropdownDialerReducer";
import toastrBoxReducer from "./toastrBox/toastrBoxReducer";
import assignableReducer from "./assignable/assignableReducer";
import conversationsReducer from "./inbox/conversationsReducer";
import contactEventsReducer from "./inbox/contactEventsReducer";
import callCampaignReducer from "./campaign/callCampaignReducer";
import pubnubCallbacksReducer from "./pubNub/pubnubCallbacksReducer";
import telnyxClientReducer from "./telnyxClient/telnyxClientReducer";
import globalSlideOutReducer from "./slideOut/globalSlideOutReducer";
import memberStatusReducer from "./memberStatus/memberStatusReducer";
import navigatorSlideOutReducer from "./slideOut/navigatorSlideOutReducer";
import organizationStatReducer from "./organizationStat/organizationStatReducer";
import siteWidgetFormSubmissionReducer from "./formSubmission/formSubmissionReducer";
import billingUpgradeModalReducer from "./billingUpgradeModal/billingUpgradeModalReducer";
import featureUpgradeModalReducer from "./featureUpgradeModal/featureUpgradeModalReducer";
import platformSubscriptionUpdateReducer from "./updatePlatformSubscription/platformSubscriptionUpdateReducer";

const appReducer = combineReducers({
  task: taskReducer,
  call: callReducer,
  auth: authReducer,
  error: errorReducer,
  online: onlineReducer,
  dialer: dialerReducer,
  replay: replayReducer,
  prompt: promptReducer,
  pubNub: pubNubReducer,
  balance: balanceReducer,
  inboxes: inboxesReducer,
  toastrBox: toastrBoxReducer,
  assignables: assignableReducer,
  telnyxClient: telnyxClientReducer,
  memberStatus: memberStatusReducer,
  callCampaign: callCampaignReducer,
  conversations: conversationsReducer,
  contactEvents: contactEventsReducer,
  globalSlideOut: globalSlideOutReducer,
  pubnubCallbacks: pubnubCallbacksReducer,
  organizationStat: organizationStatReducer,
  navigatorSlideOut: navigatorSlideOutReducer,
  billingUpgradeModal: billingUpgradeModalReducer,
  featureUpgradeModal: featureUpgradeModalReducer,
  siteWidgetFormSubmission: siteWidgetFormSubmissionReducer,
  platformSubscriptionUpdate: platformSubscriptionUpdateReducer
});

const rootReducer = (state, action) => {
  if (action.type === CLEAR_WORSKPACE) return appReducer(getDefaultState(), action);

  return appReducer(state, action);
};

export default rootReducer;
