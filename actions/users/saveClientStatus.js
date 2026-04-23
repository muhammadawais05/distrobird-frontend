const saveClientStatus =
  () =>
  async (_dispatch, getState, { api }) => {
    function onSuccess(response) {
      return response;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const response = await api.post(`/users/client_status`, { withCredentials: true });
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default saveClientStatus;
