import { normalizeData } from "../../lib/object";
import * as authConstants from "../../constants/auth";

const createOrganization = (values) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    const data = normalizeData(response);
    const organization = Object.values(data.organization)[0];

    dispatch({
      type: authConstants.ORGANIZATION_CREATED,
      payload: {
        organization,
        user: Object.values(data.user)[0],
        member: Object.values(data.member)[0]
      }
    });
    return response;
  }

  function onError(error) {
    dispatch({ type: "ERROR_GENERATED", error });
    return Promise.reject(error.response);
  }

  try {
    dispatch({ type: authConstants.CREATING_ORGANIZATION });
    const organizations_response = await api.post("/organizations", values);
    return onSuccess(organizations_response);
  } catch (error) {
    return onError(error);
  }
};

export default createOrganization;
