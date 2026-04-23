const getIntegrationCategoryTypes = url => async (
  dispatch,
  getState,
  { api }
) => {
  const onSuccess = response => {
    return response;
  };

  const onError = error => {
    return Promise.reject(error.response);
  };

  try {
    const response = await api.get(url);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getIntegrationCategoryTypes;
