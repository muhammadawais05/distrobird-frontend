const resetPassword = (values, headers) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.put("/auth/password", values, {
      headers
    });
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default resetPassword;
