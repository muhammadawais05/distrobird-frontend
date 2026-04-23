import { normalizeData } from "../../lib/object";

const updateOrganizationIntegration = (params) => async (
  dispatch,
  getState,
  { api }
) => {
  const onSuccess = (response) => {
    return normalizeData(response);
  };

  const onError = (error) => {
    return Promise.reject(error.response);
  };

  try {
    const organizationId = getState().auth.organization.id;
    const { id, data } = params;
    const response = await api.patch(
      `/organizations/${organizationId}/organization_integrations/${id}`,
      data
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateOrganizationIntegration;
