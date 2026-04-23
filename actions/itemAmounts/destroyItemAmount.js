const destroyItemAmount = id => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${organizationId}/item_amounts/${id}`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyItemAmount;
