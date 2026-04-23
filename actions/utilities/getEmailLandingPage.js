const getEmailLandingPage = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.get("/email_landing_page", {
      params
    });
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getEmailLandingPage;
