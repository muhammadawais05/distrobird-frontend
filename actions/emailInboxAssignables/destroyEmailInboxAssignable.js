const destroyEmailInboxAssignable = (id) => async (
  _dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${orgId}/email_inbox_assignables/${id}`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};
export default destroyEmailInboxAssignable;
