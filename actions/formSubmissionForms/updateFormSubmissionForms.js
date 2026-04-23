import { normalizeData } from "../../lib/object";

const updateFormSubmissionForms = (params) => async (_dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const url = `/organizations/${orgId}/form_submission_forms/update_form_submission_forms`;
    const response = await api.put(url, params);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateFormSubmissionForms;
