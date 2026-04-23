import { normalizeData } from "../../lib/object";

const updateRule = (data) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = data;
    const organizationId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${organizationId}/rules/${id}`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateRule;
