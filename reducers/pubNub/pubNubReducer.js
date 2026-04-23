import * as constants from "../../constants/pubNub";

const pubNubReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.SET_PUB_NUB:
      return {
        ...state,
        ...action.payload
      };
    default:
      return state;
  }
};

export default pubNubReducer;
