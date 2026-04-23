import { normalizeData } from "../../lib/object";

const updateStatus = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const { id, ...rest } = params;
    const response = await api.put(
      `/organizations/${orgId}/sequence_exclusion_audiences/${id}/update_status`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateStatus;
