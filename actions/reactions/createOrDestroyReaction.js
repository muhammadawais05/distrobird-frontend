import { normalizeData } from "../../lib/object";

const createOrDestroyReaction = (values) => async (
  _dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.post(
      `/organizations/${orgId}/reactions/create_or_destroy`,
      values
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createOrDestroyReaction;
