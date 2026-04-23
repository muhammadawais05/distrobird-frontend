import { normalizeData } from "../../lib/object";

const destroyNumbers = data => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${orgId}/number_groups/destroy_numbers`,
      { data: data }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyNumbers;
