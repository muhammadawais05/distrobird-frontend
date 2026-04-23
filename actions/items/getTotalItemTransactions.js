const getTotalItemTransactions = (organization_id, item_id) => async (
  dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.get(
      `/organizations/${organizationId}/items/${item_id}/total_transaction`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getTotalItemTransactions;
