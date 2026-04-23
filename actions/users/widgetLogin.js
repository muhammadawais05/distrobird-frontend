import { normalizeData } from "../../lib/object";
import { setAxiosAuthHeaders } from "../../lib/authOperations";

const widgetLogin = params => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    setAxiosAuthHeaders(api.defaults, response.headers);
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.get(`/users/widget_login`, { params });
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default widgetLogin;
