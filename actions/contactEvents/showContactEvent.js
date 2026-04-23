import { normalizeData } from "../../lib/object";

const showContactEvent =
  (data, normalize = true) =>
  async (_dispatch, getState, { api }) => {
    function onSuccess(response) {
      return normalize ? normalizeData(response) : response;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const { id, ...params } = data;
      const response = await api.get(`/organizations/${getState().auth.organization.id}/contact_events/${id}`, {
        params
      });
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default showContactEvent;
