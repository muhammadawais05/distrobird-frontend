import { normalizeData } from "../../lib/object";

const createNGPIntegration = (params) => async (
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
    const response = await api.post(
      `/organizations/${organizationId}/organization_integrations/create_ngp`,
      params
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createNGPIntegration;
