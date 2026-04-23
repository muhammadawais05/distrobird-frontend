import authCleanup from "../../lib/authCleanup";
import { removeDocumentAuthCookies } from "../../lib/authOperations";
import { SIGNING_OUT_USER, ERROR_GENERATED } from "../../constants/auth";

const signOut =
  (values) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      removeDocumentAuthCookies(); // Remove auth cookies
      authCleanup();
      return response;
    }

    function onError(error) {
      dispatch({ type: ERROR_GENERATED, payload: { signingOut: false } });
      return Promise.reject(error.response);
    }

    try {
      dispatch({ type: SIGNING_OUT_USER });
      const response = await api.delete("/auth/sign_out", values);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default signOut;
