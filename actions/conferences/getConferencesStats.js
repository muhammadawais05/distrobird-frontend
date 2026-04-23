import { normalizeData } from "../../lib/object";

const getConferencesStats = (url) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    const payload = normalizeData(response);

    return payload;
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

export default getConferencesStats;
