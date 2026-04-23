const updateStatus = values => async (dispatch, getState, { api }) => {
  const { id, ...params } = values;
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${organizationId}/items/${id}/update_status`,
      params
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateStatus;
