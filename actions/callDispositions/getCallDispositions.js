import { normalizeData } from "../../lib/object";

const getCallDispositions = (url, normalize = true) => async (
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
    const call_dispositions_response = await api.get(url);
    return onSuccess(call_dispositions_response);
  } catch (error) {
    return onError(error);
  }
};

export default getCallDispositions;
