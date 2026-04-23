import * as constants from "../../constants/navigatorSlideout";

const navigatorSlideOutReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.UPDATE_NAVIGATOR_SLIDE_OUT:
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export default navigatorSlideOutReducer;
