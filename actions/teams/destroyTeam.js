import { normalizeData } from "../../lib/object";

const destroyTeam = (data) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...params } = data;
    const organizationId = getState().auth.organization.id;
    const response = await api.delete(`/organizations/${organizationId}/teams/${id}`, { params });
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyTeam;
