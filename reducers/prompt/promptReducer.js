import * as constants from "../../constants/prompt";

const promptReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.OPEN_PROMPT:
      return { ...state, ...action.payload };
    case constants.CLOSE_PROMPT:
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export default promptReducer;
