const createPlatformSubscription = (params) => async (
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

  const orgId = getState().auth.organization.id;

  try {
    const response = await api.post(
      `/organizations/${orgId}/platform_subscriptions`,
      params
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createPlatformSubscription;
