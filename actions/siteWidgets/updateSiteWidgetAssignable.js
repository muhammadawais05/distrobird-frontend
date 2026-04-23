import { normalizeData } from "../../lib/object";

const updateSiteWidgetAssignable = (params) => async (
  _dispatch,
  getState,
  { api }
) => {
  const { id, ...rest } = params;
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${organizationId}/site_widgets/${id}/update_assignable`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateSiteWidgetAssignable;
