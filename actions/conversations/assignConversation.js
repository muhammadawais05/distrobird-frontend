const assignConversation = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = params;
    const organizationId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${organizationId}/conversations/${id}/assign`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default assignConversation;
