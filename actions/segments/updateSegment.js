import { normalizeData } from "../../lib/object";

const updateSegment = (data) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = data;
    const orgId = getState().auth.organization.id;
    const response = await api.patch(
      `organizations/${orgId}/segments/${id}`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateSegment;
