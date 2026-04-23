const Unsubscribe = (uid) => async (_dispatch, _getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.delete(
      `/organizations/campaign_interactions/unsubscribe?uid=${uid}`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default Unsubscribe;
