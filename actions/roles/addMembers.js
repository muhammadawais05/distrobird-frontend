import { normalizeData } from "../../lib/object";

const addMembers = (values) => async (dispatch, getState, { api }) => {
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
      `/organizations/${orgId}/roles/${id}/add_members`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default addMembers;
