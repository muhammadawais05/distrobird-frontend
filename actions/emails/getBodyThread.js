const getBodyThread =
  (params) =>
  async (_dispatch, getState, { api }) => {
    function onSuccess(response) {
      return response.data;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const orgId = getState().auth.organization.id;
      const response = await api.get(`/organizations/${orgId}/emails/body_thread`, {
        params
      });
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default getBodyThread;
