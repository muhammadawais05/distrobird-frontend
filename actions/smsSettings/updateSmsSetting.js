import { normalizeData } from "../../lib/object";

const updateSmsSetting = (id, smsSettings) => async (
  dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }
  const organizationId = getState().auth.organization.id;
  try {
    const response = await api.put(
      `/organizations/${organizationId}/sms_settings/${id}`,
      smsSettings
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateSmsSetting;
