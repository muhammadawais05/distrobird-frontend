import { normalizeData } from "../../lib/object";

const createAdminPartner = values => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.post("admin/partners", values);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createAdminPartner;
