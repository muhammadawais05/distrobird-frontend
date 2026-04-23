import { normalizeData } from "../../lib/object";

const destroyTeamMember =
  (data) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      return normalizeData(response);
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const organizationId = getState().auth.organization.id;
      const response = await api.delete(`/organizations/${organizationId}/team_members/destroy_team_member`, {
        params: data
      });
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default destroyTeamMember;
