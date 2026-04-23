const destroyMediaAttachment = (id, params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = 1;
    const response = await api.delete(`/organizations/${orgId}/call_settings/${id}/destroy_media_attachment`, {
      params
    });
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyMediaAttachment;
