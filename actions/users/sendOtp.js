const sendOtp =
  (params) =>
  async (_dispatch, getState, { api }) => {
    function onSuccess(response) {
      return response;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const { id } = getState().auth.user;
      const response = await api.post(`/users/${id}/send_otp`, params);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default sendOtp;
