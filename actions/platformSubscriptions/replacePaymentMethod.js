import { normalizeData } from "../../lib/object";

const replacePaymentMethod = (params) => async (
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
      `/organizations/${orgId}/platform_subscriptions/${id}/payment_method`,
      data
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default replacePaymentMethod;
