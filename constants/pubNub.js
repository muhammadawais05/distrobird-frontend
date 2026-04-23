// for publish reducer
const SET_PUB_NUB = "SET_PUB_NUB";
const INITIAL_STATE = { pubNub: null };

// for publish callbacks reducer
const INITIAL_PUBNUB_CALLBACKS_STATE = {
  status: {},
  message: {}, // { `${channelName}-${type}` : payload }
  presence: {},
  register: {}
};

const DELETE_PUBNUB_CALLBACK = "DELETE_PUBNUB_CALLBACK";
const REGISTER_PUBNUB_CALLBACK = "REGISTER_PUBNUB_CALLBACK";
const ADD_PUBNUB_CALLBACK_PAYLOAD = "ADD_PUBNUB_CALLBACK_PAYLOAD";

export {
  SET_PUB_NUB,
  INITIAL_STATE,
  DELETE_PUBNUB_CALLBACK,
  REGISTER_PUBNUB_CALLBACK,
  ADD_PUBNUB_CALLBACK_PAYLOAD,
  INITIAL_PUBNUB_CALLBACKS_STATE
};
