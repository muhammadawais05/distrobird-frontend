import { normalizeData } from "../../lib/object";

const createItem = params => async (dispatch, getState, { api }) => {
  const { item } = params;
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.post(
      `/organizations/${organizationId}/items`,
      item
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createItem;
