import { normalizeData } from "../../lib/object";

const suggestCallerId = params => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.get(
      `/organizations/${orgId}/numbers/suggest_caller_id`,
      { params }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default suggestCallerId;
