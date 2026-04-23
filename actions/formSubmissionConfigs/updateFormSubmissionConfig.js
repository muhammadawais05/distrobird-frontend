import { normalizeData } from "../../lib/object";

const updateFormSubmissionConfig = params => async (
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
    const { id, ...rest } = params;
    const orgId = getState().auth.organization.id;
    const url = `/organizations/${orgId}/form_submission_configs/${id}`;
    const response = await api.put(url, rest);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateFormSubmissionConfig;
