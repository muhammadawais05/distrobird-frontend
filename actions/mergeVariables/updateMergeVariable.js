import { normalizeData } from "../../lib/object";

const updateMergeVariable = values => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = values;
    const orgId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${orgId}/merge_variables/${id}`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateMergeVariable;
