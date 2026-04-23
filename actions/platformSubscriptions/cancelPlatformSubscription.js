import { normalizeData } from "../../lib/object";

const cancelPlatformSubscription = (values) => async (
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

  const { id, ...params } = values;
  const orgId = getState().auth.organization.id;

  try {
    const response = await api.put(
      `/organizations/${orgId}/platform_subscriptions/${id}/cancel`,
      params
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default cancelPlatformSubscription;
