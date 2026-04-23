import { UPDATE_CALL_CAMPAIGN } from "../../constants/campaign";

const updateCallCampaignState = (payload) => async (dispatch) => {
  dispatch({
    payload,
    type: UPDATE_CALL_CAMPAIGN
  });
};

export default updateCallCampaignState;
