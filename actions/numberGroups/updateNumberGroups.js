import { normalizeData } from "../../lib/object";

const updateNumberGroups = values => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${orgId}/number_groups/update_number_groups`,
      values
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateNumberGroups;
