const sendTestEmailCampaign = (values) => async (
  dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = values;
    const organizationId = getState().auth.organization.id;
    const response = await api.post(
      `/organizations/${organizationId}/email_campaigns/${id}/send_test`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default sendTestEmailCampaign;
