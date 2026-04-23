import { normalizeData } from "../../lib/object";

const showPerson = params => async (dispatch, getState, { api }) => {
  const { id, ...rest } = params;
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  const orgId = getState().auth.organization.id;
  try {
    const response = await api.get(`/organizations/${orgId}/people/${id}`, {
      params: rest
    });
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default showPerson;
