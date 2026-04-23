import * as constants from "../../constants/calls";

const callReducer = (state = constants.CALL_DETAIL_INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.SET_PUB_NUB_CALL_DATA:
      return { ...state, ...action.payload };
    case constants.UPDATE_CALL_DATA:
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export default callReducer;
