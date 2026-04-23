const transferConference = data => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...params } = data;
    const orgId = getState().auth.organization.id;
    const response = await api.post(
      `/organizations/${orgId}/conferences/${id}/transfer`,
      params
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default transferConference;
