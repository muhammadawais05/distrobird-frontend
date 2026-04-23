import * as constants from "../../constants/updatePlatformSubscription";

const platformSubscriptionUpdateReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.SET_PLATFORM_SUBSCRIPTION_UPDATE_AVAILABLE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export default platformSubscriptionUpdateReducer;
