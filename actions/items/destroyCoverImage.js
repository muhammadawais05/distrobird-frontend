const destroyCoverImage = id => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${organizationId}/items/${id}/destroy_cover_image`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyCoverImage;
