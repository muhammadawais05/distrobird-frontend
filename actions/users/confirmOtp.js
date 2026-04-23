import { normalizeData } from "../../lib/object";
import { UPDATE_AUTH } from "../../constants/auth";

const confirmOtp = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    if (response.data.error_text) return response.data;

    const { id } = getState().auth.user;
    const payload = normalizeData(response);
    if (payload.user) {
      // NOTE: Don't send backup_code to redux
      const { backup_code, ...attributes } = payload.user[id].attributes;
      dispatch({
        type: UPDATE_AUTH,
        payload: { user: { ...payload.user[id], attributes } }
      });
      return { backup_code };
    }

    return undefined;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id } = getState().auth.user;
    const response = await api.post(`/users/${id}/confirm_otp`, params);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default confirmOtp;
