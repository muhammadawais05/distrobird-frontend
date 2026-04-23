import { normalizeData } from "../../lib/object";

const getEmails =
  (params, normalize = true) =>
  async (_dispatch, getState, { api }) => {
    function onSuccess(response) {
      return normalize ? normalizeData(response) : response.data;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const orgId = getState().auth.organization.id;
      const response = await api.get(`/organizations/${orgId}/emails`, {
        params
      });
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default getEmails;
