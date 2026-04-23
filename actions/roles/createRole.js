import { normalizeData } from "../../lib/object";

const createRole = (data) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.post(
      `/organizations/${organizationId}/roles`,
      data
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createRole;
