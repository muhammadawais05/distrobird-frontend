import { normalizeData } from "../../lib/object";

const resendInvitation = (id) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  const orgId = getState().auth.organization.id;

  try {
    const response = await api.put(
      `/organizations/${orgId}/invitations/${id}/resend`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default resendInvitation;
