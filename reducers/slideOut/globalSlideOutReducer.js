import * as constants from "../../constants/globalSlideOut";

const globalSlideOutReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.SHOW_GLOBAL_SLIDE_OUT:
      return {
        ...state,
        ...action.payload
      };
    case constants.CLOSE_GLOBAL_SLIDE_OUT:
      return {
        ...state,
        ...action.payload
      };
    default:
      return state;
  }
};

export default globalSlideOutReducer;
