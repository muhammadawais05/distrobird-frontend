import { normalizeData } from "../../lib/object";

const showSequenceItem = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = params;
    const organizationId = getState().auth.organization.id;
    const response = await api.get(
      `/organizations/${organizationId}/sequence_items/${id}`,
      { params: rest }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default showSequenceItem;
