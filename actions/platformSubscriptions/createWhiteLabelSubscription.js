const createWhiteLabelSubscription = params => async (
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
    const response = await api.post("/admin/platform_subscriptions", params);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createWhiteLabelSubscription;
