import { normalizeData } from "../../lib/object";

const destroyDnc = values => async (dispatch, getState, { api }) => {
  const { id, ...params } = values;
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.delete(`/organizations/${orgId}/dncs/${id}`, {
      params
    });
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};
export default destroyDnc;
