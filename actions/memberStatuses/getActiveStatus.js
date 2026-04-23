import { normalizeData } from "../../lib/object";

const getActiveStatus = (memberId) => async (_dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.get(
      `/organizations/${orgId}/member_statuses/active_status?member_id=${memberId}`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getActiveStatus;
