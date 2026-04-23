import { setAuthInfo } from "../../lib/authOperations";
import { CREATED_USER, CREATING_USER, ERROR_GENERATED } from "../../constants/auth";

const signUp =
  (values) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      const payload = { user: response.data.data };
      dispatch({ payload, type: CREATED_USER });
      setAuthInfo(response.headers, {});
      return payload;
    }

    function onError(error) {
      dispatch({ type: ERROR_GENERATED, payload: { creatingUser: false } });
      return Promise.reject(error.response);
    }

    try {
      dispatch({ type: CREATING_USER });
      const response = await api.post("/auth", values);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default signUp;
