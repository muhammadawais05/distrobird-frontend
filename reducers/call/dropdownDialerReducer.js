import * as constants from "../../constants/calls";

const dialerReducer = (state = constants.DIALER_INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.SET_DIALER:
      return { ...state, ...action.payload };
    case constants.RESET_DIALER:
      return { ...constants.DIALER_INITIAL_STATE };
    default:
      return state;
  }
};

export default dialerReducer;
