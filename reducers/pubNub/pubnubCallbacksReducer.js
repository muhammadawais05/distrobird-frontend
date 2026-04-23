import {
  DELETE_PUBNUB_CALLBACK,
  REGISTER_PUBNUB_CALLBACK,
  ADD_PUBNUB_CALLBACK_PAYLOAD,
  INITIAL_PUBNUB_CALLBACKS_STATE
} from "../../constants/pubNub";
import { omitObjectKey } from "../../lib/object";

const pubnubCallbacksReducer = (state = INITIAL_PUBNUB_CALLBACKS_STATE, action) => {
  switch (action.type) {
    case REGISTER_PUBNUB_CALLBACK: {
      return {
        ...state,
        register: {
          ...state.register,
          [action.payload.channelType]: true
        }
      };
    }

    case ADD_PUBNUB_CALLBACK_PAYLOAD: {
      if (state.register[action.payload.channelType])
        return {
          ...state,
          [action.payload.callbackType]: {
            ...state[action.payload.callbackType],
            [action.payload.channelType]: action.payload.data
          }
        };

      return state;
    }

    case DELETE_PUBNUB_CALLBACK: {
      return {
        ...state,
        [action.payload.callbackType]: omitObjectKey(state[action.payload.callbackType], action.payload.channelType),
        register: omitObjectKey(state.register, action.payload.channelType)
      };
    }

    default:
      return state;
  }
};

export default pubnubCallbacksReducer;
