import { normalizeData } from "../../lib/object";

const showInvoice = params => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = params;
    const orgId = getState().auth.organization.id;
    const response = await api.get(`/organizations/${orgId}/invoices/${id}`, {
      params: rest
    });
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default showInvoice;
