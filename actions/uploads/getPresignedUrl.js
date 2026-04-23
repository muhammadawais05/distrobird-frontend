const getPresignedUrl = (values) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.post(`/organizations/${organizationId}/uploads/presigned_url`, values);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getPresignedUrl;
