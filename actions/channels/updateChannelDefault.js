import { normalizeData } from "../../lib/object";

const updateChannelDefault = (id) => async (_dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${orgId}/channels/${id}/default`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateChannelDefault;
