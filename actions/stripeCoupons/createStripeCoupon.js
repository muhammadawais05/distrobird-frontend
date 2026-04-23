import { normalizeData } from "../../lib/object";

const createStripeCoupon = params => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.post(`/admin/stripe_coupons`, params);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createStripeCoupon;
