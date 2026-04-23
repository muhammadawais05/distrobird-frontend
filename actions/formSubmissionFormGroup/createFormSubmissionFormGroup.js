import { normalizeData } from "../../lib/object";

const createFormSubmissionFormGroup = params => async (
  dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const url = `/organizations/${orgId}/form_submission_form_groups`;
    const response = await api.post(url, params);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createFormSubmissionFormGroup;
