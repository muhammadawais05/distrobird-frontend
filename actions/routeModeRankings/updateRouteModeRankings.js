import { normalizeData } from "../../lib/object";

const updateRouteModeRankings = (data) => async (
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
    const response = await api.put(
      `/organizations/${organizationId}/route_mode_rankings/update_route_mode_rankings`,
      data
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateRouteModeRankings;
