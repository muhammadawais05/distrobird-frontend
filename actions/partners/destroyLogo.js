const destroyLogo = id => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.delete(`admin/partners/${id}/destroy_logo`);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyLogo;
