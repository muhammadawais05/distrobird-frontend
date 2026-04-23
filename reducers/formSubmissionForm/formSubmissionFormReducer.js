import * as constants from "../../constants/siteWidget";

const formSubmissionFormReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.SET_SITE_WIDGET_FORM_SUBMISSION_DATA:
      return action.payload;
    default:
      return state;
  }
};

export default formSubmissionFormReducer;
