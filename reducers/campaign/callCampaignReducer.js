import * as constants from "../../constants/campaign";

const callCampaignReducer = (state = constants.CALL_CAMPAIGN_INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.UPDATE_CALL_CAMPAIGN:
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export default callCampaignReducer;
