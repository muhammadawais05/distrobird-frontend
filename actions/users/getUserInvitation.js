import { normalizeData } from "../../lib/object";

const getUserInvitation = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.get(`/users/invitation`, {
      params
    });
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getUserInvitation;
