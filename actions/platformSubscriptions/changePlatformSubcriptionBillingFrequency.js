import { normalizeData } from "../../lib/object";

const changePlatformSubcriptionBillingFrequency = (params) => async (
  dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  const { id, ...data } = params;
  const orgId = getState().auth.organization.id;

  try {
    const response = await api.put(
      `/organizations/${orgId}/platform_subscriptions/${id}/billing_frequency`,
      data
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default changePlatformSubcriptionBillingFrequency;
