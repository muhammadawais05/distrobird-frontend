import { normalizeData } from "../../lib/object";

const createSiteWidget = params => async (_dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const url = `/organizations/${orgId}/site_widgets`;
    const response = await api.post(url, params);

    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createSiteWidget;
