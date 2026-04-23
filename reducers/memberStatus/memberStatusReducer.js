import * as constants from "../../constants/memberStatus";

const memberStatusReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.SET_MEMBER_STATUS_PAYLOAD:
      return action.payload;
    default:
      return state;
  }
};

export default memberStatusReducer;
