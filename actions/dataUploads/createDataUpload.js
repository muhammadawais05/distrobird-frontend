const createDataUpload = (values) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const res = await api.post(`/organizations/${orgId}/data_uploads`, values);
    return onSuccess(res);
  } catch (error) {
    return onError(error);
  }
};

export default createDataUpload;
