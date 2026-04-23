import { normalizeData } from "../../lib/object";

const updateSequenceExclusionStatus = (id) => async (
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
    const response = await api.put(
      `/organizations/${orgId}/sequence_exclusions/${id}/update_status`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateSequenceExclusionStatus;
