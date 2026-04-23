const destroyOrganizationIntegration = (id) => async (
  dispatch,
  getState,
  { api }
) => {
  const onSuccess = (response) => {
    return response;
  };

  const onError = (error) => {
    return Promise.reject(error.response);
  };

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${organizationId}/organization_integrations/${id}`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyOrganizationIntegration;
