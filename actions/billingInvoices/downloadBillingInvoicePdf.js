const downloadBillingInvoicePdf = (id) => async (_dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  const orgId = getState().auth.organization.id;

  try {
    const response = await api.get(`/organizations/${orgId}/billing_invoices/${id}/download_pdf`, {
      responseType: "blob"
    });
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default downloadBillingInvoicePdf;
