import { normalizeData } from "../../lib/object";

const updatePaymentForm = params => async (dispatch, getState, { api }) => {
  const { id, payment_form } = params;

  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${organizationId}/payment_forms/${id}`,
      payment_form
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updatePaymentForm;
