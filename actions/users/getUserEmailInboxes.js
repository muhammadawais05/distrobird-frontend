import { normalizeData } from "../../lib/object";

const getUserEmailInboxes =
  (params, normalize = true) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      return normalize ? normalizeData(response) : response.data;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const { id } = getState().auth.user;
      const response = await api.get(`/users/${id}/email_inboxes`, {
        params
      });
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default getUserEmailInboxes;
