import { normalizeData } from "../../lib/object";

const getNextAudience =
  (params) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      return normalizeData(response);
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const organizationId = getState().auth.organization.id;
      const response = await api.get(`/organizations/${organizationId}/campaign_audiences/next_audience`, { params });
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default getNextAudience;
