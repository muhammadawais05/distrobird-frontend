import { CALL_CAMPAIGN_INITIAL_STATE } from "../constants/campaign";
import { INITIAL_STATE as TASK_INITIAL_STATE } from "../constants/task";
import { INITIAL_STATE as AUTH_INITIAL_STATE } from "../constants/auth";
import { initialState as ERROR_INITIAL_STATE } from "./error/errorReducer";
import { INITIAL_STATE as PROMPT_INITIAL_STATE } from "../constants/prompt";
import { INITIAL_STATE as ONLINE_INITIAL_STATE } from "../constants/online";
import { initialState as REPLAY_INITIAL_STATE } from "./replay/replayReducer";
import { INITIAL_STATE as BALANCE_INITIAL_STATE } from "../constants/balance";
import { initialState as INITIAL_INBOXES_STATE } from "./inbox/inboxesReducer";
import { CALL_DETAIL_INITIAL_STATE, DIALER_INITIAL_STATE } from "../constants/calls";
import { INITIAL_STATE as SITE_WIDGET_INITIAL_STATE } from "../constants/siteWidget";
import { INITIAL_STATE as ASSIGNABLES_INITIAL_STATE } from "../constants/assignables";
import { initialState as TOASTR_BOX_INITIAL_STATE } from "./toastrBox/toastrBoxReducer";
import { INITIAL_STATE as TELNYX_CLIENT_INITIAL_STATE } from "../constants/telnyxClient";
import { INITIAL_STATE as MEMBER_STATUS_INITIAL_STATE } from "../constants/memberStatus";
import { initialState as INITIAL_CONVERSATIONS_STATE } from "./inbox/conversationsReducer";
import { initialState as INITIAL_CONTACT_EVENTS_STATE } from "./inbox/contactEventsReducer";
import { INITIAL_STATE as GLOBAL_SLIDEOUT_INITIAL_STATE } from "../constants/globalSlideOut";
import { INITIAL_STATE as ORGANIZATION_STAT_INITIAL_STATE } from "../constants/organizationStat";
import { INITIAL_STATE as NAVIGATOR_SLIDEOUT_INITIAL_STATE } from "../constants/navigatorSlideout";
import { INITIAL_STATE as BILLING_UPGRADE_MODAL_INITIAL_STATE } from "../constants/billingUpgradeModal";
import { INITIAL_STATE as FEATURE_UPGRADE_MODAL_INITIAL_STATE } from "../constants/featureUpgradeModal";
import { INITIAL_PUBNUB_CALLBACKS_STATE, INITIAL_STATE as PUBNUB_INITIAL_STATE } from "../constants/pubNub";
import { INITIAL_STATE as UPDATE_PLATFORM_SUBSCRIPTION_INITIAL_STATE } from "../constants/updatePlatformSubscription";

const stateMap = {
  task: TASK_INITIAL_STATE,
  auth: AUTH_INITIAL_STATE,
  error: ERROR_INITIAL_STATE,
  online: ONLINE_INITIAL_STATE,
  dialer: DIALER_INITIAL_STATE,
  replay: REPLAY_INITIAL_STATE,
  prompt: PROMPT_INITIAL_STATE,
  pubNub: PUBNUB_INITIAL_STATE,
  balance: BALANCE_INITIAL_STATE,
  inboxes: INITIAL_INBOXES_STATE,
  call: CALL_DETAIL_INITIAL_STATE,
  toastrBox: TOASTR_BOX_INITIAL_STATE,
  assignables: ASSIGNABLES_INITIAL_STATE,
  telnyxClient: TELNYX_CLIENT_INITIAL_STATE,
  memberStatus: MEMBER_STATUS_INITIAL_STATE,
  callCampaign: CALL_CAMPAIGN_INITIAL_STATE,
  conversations: INITIAL_CONVERSATIONS_STATE,
  contactEvents: INITIAL_CONTACT_EVENTS_STATE,
  globalSlideOut: GLOBAL_SLIDEOUT_INITIAL_STATE,
  pubnubCallbacks: INITIAL_PUBNUB_CALLBACKS_STATE,
  organizationStat: ORGANIZATION_STAT_INITIAL_STATE,
  navigatorSlideOut: NAVIGATOR_SLIDEOUT_INITIAL_STATE,
  siteWidgetFormSubmission: SITE_WIDGET_INITIAL_STATE,
  billingUpgradeModal: BILLING_UPGRADE_MODAL_INITIAL_STATE,
  featureUpgradeModal: FEATURE_UPGRADE_MODAL_INITIAL_STATE,
  platformSubscriptionUpdate: UPDATE_PLATFORM_SUBSCRIPTION_INITIAL_STATE
};

const getDefaultState = (exclude = {}) => {
  const defaultState = {};
  Object.keys(stateMap).forEach((key) => {
    if (!exclude[key]) {
      defaultState[key] = stateMap[key];
    }
  });
  return defaultState;
};

export default getDefaultState;
