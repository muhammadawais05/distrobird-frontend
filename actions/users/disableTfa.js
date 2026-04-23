import { normalizeData } from "../../lib/object";
import { UPDATE_AUTH } from "../../constants/auth";

const disableTfa = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    if (response.data.error_text) return response.data;

    const { id } = getState().auth.user;
    const payload = normalizeData(response);
    if (payload.user)
      dispatch({ type: UPDATE_AUTH, payload: { user: payload.user[id] } });

    return payload;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id } = getState().auth.user;
    const response = await api.post(`/users/${id}/disable_tfa`, params);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default disableTfa;
