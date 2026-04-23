import { normalizeData } from "../../lib/object";

const updateInvoice = params => async (dispatch, getState, { api }) => {
  const { id, ...rest } = params;
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${orgId}/invoices/${id}`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateInvoice;
