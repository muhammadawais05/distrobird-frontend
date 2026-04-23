import { normalizeData } from "../../lib/object";

const confirmOtp = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data.error_text ? response.data : normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.post(
      `/organizations/${organizationId}/verified_numbers/confirm_otp`,
      params
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default confirmOtp;
