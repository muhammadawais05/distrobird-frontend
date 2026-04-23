import { UPDATE_TELNYX_DATA } from "../../constants/telnyxClient";

const updateTelnyxData = (payload) => async (dispatch) => {
  dispatch({
    payload,
    type: UPDATE_TELNYX_DATA
  });
};

export default updateTelnyxData;
