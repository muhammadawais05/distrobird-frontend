import { normalizeData } from "../../lib/object";

const getRouteModeRankings = (params, normalize = true) => async (
  dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return normalize ? normalizeData(response) : response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.get(
      `/organizations/${orgId}/route_mode_rankings`,
      { params }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getRouteModeRankings;
