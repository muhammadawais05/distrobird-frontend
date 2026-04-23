import { setAuthInfo } from "../../lib/authOperations";

const updateMember =
  (id, values) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      setAuthInfo(response.headers, {}); // TODO check member email changed
      return response;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const orgId = getState().auth.organization.id;
      const response = await api.put(`/organizations/${orgId}/members/${id}`, values);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default updateMember;
