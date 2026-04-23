import { onSignIn } from "../../lib/resourceUtil/auth";

const confirmOtp =
  (params) =>
  async (_dispatch, _getState, { api }) => {
    function onSuccess(response) {
      return response.data.error_text ? response.data : onSignIn(response);
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const response = await api.post(`/auth/confirm_otp`, params);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default confirmOtp;
