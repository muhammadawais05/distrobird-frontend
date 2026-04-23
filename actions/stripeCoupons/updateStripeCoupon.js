import { normalizeData } from "../../lib/object";

const updateStripeCoupon = values => async (dispatch, getState, { api }) => {
  const { id, ...params } = values;
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.put(`/admin/stripe_coupons/${id}`, params);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateStripeCoupon;
