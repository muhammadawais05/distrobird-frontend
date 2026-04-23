import { normalizeData } from "../../lib/object";

const updateComment = values => async (_dispatch, getState, { api }) => {
  const { id, ...params } = values;

  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${orgId}/comments/${id}`,
      params
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateComment;
