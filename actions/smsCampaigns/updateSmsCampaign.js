import { normalizeData } from "../../lib/object";

const updateSmsCampaign = (values) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const { id, ...rest } = values;
    const response = await api.patch(
      `/organizations/${orgId}/sms_campaigns/${id}`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateSmsCampaign;
