const emailEmbedDetails = params => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, email } = params;
    const orgId = getState().auth.organization?.id;
    const response = await api.post(
      `/organizations/${orgId}/payment_forms/${id}/email_embed_details`,
      { email }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default emailEmbedDetails;
