import { normalizeData } from "../../lib/object";

const addSiteWidgetsToTeam = (data) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = data;
    const organizationId = getState().auth.organization.id;
    const response = await api.post(
      `/organizations/${organizationId}/teams/${id}/add_site_widgets`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default addSiteWidgetsToTeam;
