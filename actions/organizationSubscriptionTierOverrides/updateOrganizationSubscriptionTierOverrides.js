import { normalizeData } from "../../lib/object";

const updateOrganizationSubscriptionTierOverrides = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.put(`admin/organization_subscription_tier_overrides`, params);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateOrganizationSubscriptionTierOverrides;
