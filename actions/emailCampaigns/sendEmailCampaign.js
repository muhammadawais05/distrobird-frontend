const sendEmailCampaign = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = params;
    const organizationId = getState().auth.organization.id;
    const response = await api.get(
      `/organizations/${organizationId}/email_campaigns/${id}/send_message`,
      { params: rest }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default sendEmailCampaign;
