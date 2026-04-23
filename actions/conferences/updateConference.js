import { normalizeData } from "../../lib/object";

const updateConference = (params, normalize = false) => async (
  dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return normalize ? normalizeData(response) : response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...data } = params;
    const orgId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${orgId}/conferences/${id}`,
      data
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateConference;
