import { normalizeData } from "../../lib/object";

const updateNumberGroup = values => async (dispatch, getState, { api }) => {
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
      `/organizations/${orgId}/number_groups/${id}`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateNumberGroup;
