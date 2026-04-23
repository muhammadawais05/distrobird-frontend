const getClearbitData = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.get("/clearbit", {
      params
    });
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getClearbitData;
