import { onSignIn } from "../../lib/resourceUtil/auth";
import { ERROR_GENERATED, SIGNING_IN_USER } from "../../constants/auth";

const signIn =
  (values) =>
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
      const response = await api.post("/auth/sign_in", values);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default signIn;
