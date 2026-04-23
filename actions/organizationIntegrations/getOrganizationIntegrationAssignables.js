import { normalizeData } from "../../lib/object";

const getOrganizationIntegrationAssignables = (
  organizationIntegrationId
) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.get(
      `/organizations/${organizationId}/organization_integrations/${organizationIntegrationId}/assignables`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getOrganizationIntegrationAssignables;
