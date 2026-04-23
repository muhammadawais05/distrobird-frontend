import { normalizeData } from "../../lib/object";

const inviteTeamMembers = (values) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id } = getState().auth.organization;
    const response = await api.post(`organizations/${id}/invitations`, values);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default inviteTeamMembers;
