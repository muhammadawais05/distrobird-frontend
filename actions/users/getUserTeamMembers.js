// TODO this file is no longer at the moment but leaving here for reference or future use

import { normalizeData } from "../../lib/object";

const getUserTeamMembers = (params, normalize = true) => async (
  dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return normalize ? normalizeData(response) : response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const id = getState().auth.user.id;
    const response = await api.get(`/users/${id}/team_members`, {
      params
    });
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getUserTeamMembers;
