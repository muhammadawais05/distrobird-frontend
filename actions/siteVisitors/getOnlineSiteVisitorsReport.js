const getOnlineSiteVisitorsReport = url => async (
  _dispatch,
  _getState,
  { api }
) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    // allow an extended timeout of 1 minute
    const response = await api.get(url);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getOnlineSiteVisitorsReport;
