const createStripeIntegration = (params) => async (
  dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id } = getState().auth.organization;
    const response = await api.post(
      `/organizations/${id}/organization_integrations/create_stripe`,
      params
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createStripeIntegration;
