import { normalizeData } from "../../lib/object";

const createStatus = values => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    values.organization_id = organizationId;
    const response = await api.post(
      `/organizations/${organizationId}/statuses`,
      values
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createStatus;
