import { v4 as uuidv4 } from "uuid";

import * as constants from "../../constants/siteWidget";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import FormSubmissionNotification from "../../containers/siteWidgets/show/formSubmissionConfig/formSubmissionNotification";

const setDisplayFormSubmissionNotification = (data) => async (dispatch) => {
  function onSuccess() {
    return {
      type: constants.SET_DISPLAY_FORM_SUBMISSION_NOTIFICATION,
      payload: {
        notificationMessage: data.message
      }
    };
  }

  if (data) {
    dispatch(onSuccess());
    const formSubmissionNotification = {
      form_submissions: [
        {
          id: uuidv4(),
          resource: "form_submissions",
          component: FormSubmissionNotification,
          wrapperClassName: "notification-card for-incoming-call"
        }
      ]
    };
    dispatch(openToastr(formSubmissionNotification));
  }
};

export default setDisplayFormSubmissionNotification;
