import { normalizeData } from "../../lib/object";

const updateSiteWidgetStatus = params => async (
  _dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = params;
    const orgId = getState().auth.organization.id;
    const url = `/organizations/${orgId}/site_widgets/${id}/update_status`;
    const response = await api.put(url, rest);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateSiteWidgetStatus;
