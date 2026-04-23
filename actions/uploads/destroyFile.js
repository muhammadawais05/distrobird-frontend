const destroyFile = (blobId) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${organizationId}/uploads/destroy_file`,
      { params: { blob_id: blobId } }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyFile;
