import { normalizeData } from "../../lib/object";

const showConversationEvents =
  (url, normalize = true) =>
  async (_dispatch, _getState, { api }) => {
    function onSuccess(response) {
      return normalize ? normalizeData(response) : response;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const response = await api.get(url);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default showConversationEvents;
