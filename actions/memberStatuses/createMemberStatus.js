import { normalizeData } from "../../lib/object";

const createMemberStatus =
  (data) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      return normalizeData(response);
    }

    function onError(error) {
      console.log(error);
      return Promise.reject(error.response);
    }

    try {
      const organizationId = getState().auth.organization.id;
      const response = await api.post(`/organizations/${organizationId}/member_statuses`, data);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default createMemberStatus;
