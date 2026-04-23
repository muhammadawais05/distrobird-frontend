const createNumberOrder =
  (values) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      return response;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const orgId = getState().auth.organization.id;
      const response = await api.post(`/organizations/${orgId}/number_orders`, values);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default createNumberOrder;
