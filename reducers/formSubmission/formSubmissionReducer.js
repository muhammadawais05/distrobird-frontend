import * as constants from "../../constants/siteWidget";

const formSubmissionReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.SET_SITE_WIDGET_FORM_SUBMISSION_DATA:
      return action.payload;
    case constants.SET_DISPLAY_FORM_SUBMISSION_NOTIFICATION:
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export default formSubmissionReducer;
