import { normalizeData } from "../../lib/object";

const updateCallSetting = (callSettingsId, callSettings) => async (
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
      `/organizations/${organizationId}/call_settings/${callSettingsId}`,
      callSettings
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateCallSetting;
