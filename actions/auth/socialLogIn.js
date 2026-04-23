import { onSignIn } from "../../lib/resourceUtil/auth";
import { SIGNING_IN_USER, ERROR_GENERATED } from "../../constants/auth";

const socialLogIn =
  (data) =>
  async (dispatch, _getState, { api }) => {
    function onSuccess(response) {
      return response.data.tfa_required ? response.data : onSignIn(response);
    }

    function onError(error) {
      dispatch({ type: ERROR_GENERATED, payload: { signingIn: false } });
      return Promise.reject(error.response);
    }

    try {
      dispatch({ type: SIGNING_IN_USER });
      const response = await api.post("/auth/social_log_in", data);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default socialLogIn;
