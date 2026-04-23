import { normalizeData } from "../../lib/object";

const buyLicenses = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  const orgId = getState().auth.organization.id;

  try {
    const response = await api.post(
      `/organizations/${orgId}/licenses/buy`,
      params
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default buyLicenses;
