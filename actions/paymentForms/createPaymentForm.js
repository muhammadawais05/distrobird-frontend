import { normalizeData } from "../../lib/object";

const createPaymentForm = params => async (dispatch, getState, { api }) => {
  const { payment_form } = params;
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.post(
      `/organizations/${organizationId}/payment_forms`,
      payment_form
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createPaymentForm;
