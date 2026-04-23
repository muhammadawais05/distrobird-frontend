import { normalizeData } from "../../lib/object";

const updateItem = params => async (dispatch, getState, { api }) => {
  const { id, item } = params;
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${organizationId}/items/${id}`,
      item
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateItem;
