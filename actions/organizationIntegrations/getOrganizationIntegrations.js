import { normalizeData } from "../../lib/object";
// This method takes the ID of an organization and integration
// It can be used to find out if an organization has an integration enabled.

const getOrganizationIntegrations = (url) => async (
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
    const response = await api.get(url);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getOrganizationIntegrations;
