const suggestNumber = () => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.get(
      `/organizations/${orgId}/invoices/suggest_number`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default suggestNumber;
