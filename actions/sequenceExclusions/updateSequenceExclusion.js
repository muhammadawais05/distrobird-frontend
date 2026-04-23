import { normalizeData } from "../../lib/object";

const updateSequenceExclusion = (params) => async (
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
    const organizationId = getState().auth.organization.id;
    const { id, ...rest } = params;
    const response = await api.put(
      `/organizations/${organizationId}/sequence_exclusions/${id}`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateSequenceExclusion;
