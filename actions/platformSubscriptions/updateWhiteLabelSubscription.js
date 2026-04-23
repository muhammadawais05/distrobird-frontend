const updateWhiteLabelSubscription = values => async (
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
    const response = await api.put(
      `/admin/platform_subscriptions/${id}`,
      params
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateWhiteLabelSubscription;
