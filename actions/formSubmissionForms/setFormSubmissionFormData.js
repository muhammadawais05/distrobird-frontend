import { normalizeData } from "../../lib/object";
import * as constants from "../../constants/siteWidget";

const setSiteWidgetFormSubmissionData = data => async (
  dispatch,
  _getState,
  { api }
) => {
  const payload = data ? normalizeData({ data }) : {};

  function onSuccess() {
    return {
      type: constants.SET_SITE_WIDGET_FORM_SUBMISSION_DATA,
      payload
    };
  }

  dispatch(onSuccess());
};

export default setSiteWidgetFormSubmissionData;
