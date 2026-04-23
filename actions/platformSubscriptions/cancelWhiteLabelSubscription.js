const cancelWhiteLabelSubscription = values => async (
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
    const { id, ...params } = values;
    const response = await api.delete(
      `/admin/platform_subscriptions/${id}/cancel`,
      { params }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default cancelWhiteLabelSubscription;
