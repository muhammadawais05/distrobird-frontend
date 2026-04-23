import { DELETE_PUBNUB_CALLBACK, REGISTER_PUBNUB_CALLBACK, ADD_PUBNUB_CALLBACK_PAYLOAD } from "../../constants/pubNub";

const registerPubnubCallback = (channelType) => async (dispatch) => {
  dispatch({
    payload: { channelType },
    type: REGISTER_PUBNUB_CALLBACK
  });
};

const addPubnubCallback = (callbackType, channelType, data) => async (dispatch) => {
  dispatch({
    type: ADD_PUBNUB_CALLBACK_PAYLOAD,
    payload: { callbackType, channelType, data }
  });
};

const deletePubnubCallback = (callbackType, channelType) => async (dispatch) => {
  dispatch({
    type: DELETE_PUBNUB_CALLBACK,
    payload: { callbackType, channelType }
  });
};

export { addPubnubCallback, deletePubnubCallback, registerPubnubCallback };
