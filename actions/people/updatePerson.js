import { normalizeData } from "../../lib/object";

const updatePerson = data => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = data;
    const organizationId = getState().auth.organization.id;
    const response = await api.patch(
      `organizations/${organizationId}/people/${id}`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updatePerson;
