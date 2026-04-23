import { normalizeData } from "../../lib/object";

const updateStatus = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const { id, ...rest } = params;
    const response = await api.put(
      `/organizations/${organizationId}/sequence_items/${id}/update_status`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateStatus;
