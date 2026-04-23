import { normalizeData } from "../../lib/object";

const createTransaction = params => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.post("/transactions", params);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createTransaction;
