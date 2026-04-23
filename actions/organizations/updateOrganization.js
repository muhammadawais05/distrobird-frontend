import { normalizeData } from "../../lib/object";
import * as authConstants from "../../constants/auth";

const updateOrganization = (values) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    dispatch({ type: "ERROR_GENERATED", error });
    return Promise.reject(error.response);
  }

  try {
    dispatch({ type: authConstants.UPDATING_ORGANIZATION });
    const orgId = getState().auth.organization.id;
    const response = await api.patch(`/organizations/${orgId}`, values);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateOrganization;
