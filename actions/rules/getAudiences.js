import { normalizeData } from "../../lib/object";

const getAudiences = (url, normalize = true) => async (
  dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return normalize ? normalizeData(response) : response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const audienceResponse = await api.get(url);
    return onSuccess(audienceResponse);
  } catch (error) {
    return onError(error);
  }
};

export default getAudiences;
