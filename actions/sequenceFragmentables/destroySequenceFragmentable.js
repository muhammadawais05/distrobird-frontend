const destroySequenceFragmentable = (id) => async (
  dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${orgId}/sequence_fragmentables/${id}`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroySequenceFragmentable;
