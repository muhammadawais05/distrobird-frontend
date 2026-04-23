import { DISTROBIRD_REDUX_STORE } from "../../constants/app";
import setSiteWidgetFormSubmissionData from "../../actions/formSubmissions/setSiteWidgetFormSubmissionData";
import setDisplayFormSubmissionNotification from "../../actions/formSubmissions/setDisplayFormSubmissionNotification";

const handleFormSubmissions = ({ action, payload }) => {
  if (action === "new-form-submission") {
    window[DISTROBIRD_REDUX_STORE].dispatch(setSiteWidgetFormSubmissionData(payload));
  } else if (action === "notification") {
    window[DISTROBIRD_REDUX_STORE].dispatch(setDisplayFormSubmissionNotification(payload));
  }
};

export default handleFormSubmissions;
