import { normalizeData } from "../../lib/object";

const getSubscriptionTierBillablePlatformProducts = (url) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.get(url);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getSubscriptionTierBillablePlatformProducts;
