import { normalizeData } from "../../lib/object";

const getMembers = (url, normalize = true) => async (_dispatch, _getState, { api }) => {
  function onSuccess(response) {
    if (normalize) return normalizeData(response);
    return response.data;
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

export default getMembers;
