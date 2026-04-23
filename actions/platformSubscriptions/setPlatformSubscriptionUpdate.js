import * as constants from "../../constants/updatePlatformSubscription";

const setPlatformSubscriptionUpdate = (updateAvailable) => async (dispatch) => {
  function setPlatformSubscription() {
    return {
      payload: { updateAvailable },
      type: constants.SET_PLATFORM_SUBSCRIPTION_UPDATE_AVAILABLE
    };
  }
  dispatch(setPlatformSubscription());
};

export default setPlatformSubscriptionUpdate;
