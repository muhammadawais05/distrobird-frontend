import { SET_ONLINE, INITIAL_STATE } from "../../constants/online";

const onlineReducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case SET_ONLINE:
      return { online: action.payload };
    default:
      return state;
  }
};

export default onlineReducer;
