const destroyTask = id => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const task_response = await api.delete(
      `/organizations/${organizationId}/tasks/${id}`
    );
    return onSuccess(task_response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyTask;
