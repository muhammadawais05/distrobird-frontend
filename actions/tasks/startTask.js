const startTask = (id) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.get(
      `/organizations/${organizationId}/tasks/${id}/start`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default startTask;
