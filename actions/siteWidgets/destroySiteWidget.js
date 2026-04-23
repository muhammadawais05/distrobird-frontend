import { normalizeData } from "../../lib/object";

const destroySiteWidget = id => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${orgId}/site_widgets/${id}`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroySiteWidget;
