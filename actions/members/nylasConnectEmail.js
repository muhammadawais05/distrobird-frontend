const nylasConnectEmail = (data) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { member, organization } = getState().auth;
    const response = await api.post(
      `/organizations/${organization.id}/members/${member.id}/nylas_connect_email`,
      data
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default nylasConnectEmail;
