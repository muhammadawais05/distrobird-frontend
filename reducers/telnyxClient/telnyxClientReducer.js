import * as constants from "../../constants/telnyxClient";

const telnyxClientReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.UPDATE_TELNYX_DATA:
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export default telnyxClientReducer;
