import { normalizeData } from "../../lib/object";

const createTeam = (data) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.post(
      `/organizations/${organizationId}/teams`,
      data
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createTeam;
