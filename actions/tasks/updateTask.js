import { normalizeData } from "../../lib/object";

const updateTask = (data) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const { id, ...rest } = data;
    const response = await api.put(
      `/organizations/${organizationId}/tasks/${id}`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateTask;
