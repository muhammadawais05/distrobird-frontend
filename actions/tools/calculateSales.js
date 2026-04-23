const calculateSales = (values) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }
  function onError(error) {
    return Promise.reject(error.response);
  }
  try {
    const response = await api.post("/tools/calculate_sales", values);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default calculateSales;
