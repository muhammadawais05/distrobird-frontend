const destroyFile = (attachmentId) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${organizationId}/email_campaigns/destroy_file`,
      {
        params: { attachment_id: attachmentId }
      }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyFile;
