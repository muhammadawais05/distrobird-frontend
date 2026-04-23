import { normalizeData } from "../../lib/object";

const destroyFormSubmissionForm = (id) => async (
  _dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${orgId}/form_submission_forms/${id}`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};
export default destroyFormSubmissionForm;
