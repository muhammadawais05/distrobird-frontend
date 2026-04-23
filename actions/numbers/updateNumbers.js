import { normalizeData } from "../../lib/object";

const updateNumbers = (values) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${orgId}/numbers/update_numbers`,
      values
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateNumbers;
