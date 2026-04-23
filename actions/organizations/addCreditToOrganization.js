const addCreditToOrganization = (params) => async (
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
    const response = await api.post(
      `/organizations/${orgId}/add_credit`,
      params
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default addCreditToOrganization;
