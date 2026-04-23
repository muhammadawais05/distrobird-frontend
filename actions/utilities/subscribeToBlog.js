const subscribeToBlog = (params) => async (_dispatch, _getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.post("/subscribe_to_blog", params);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default subscribeToBlog;
