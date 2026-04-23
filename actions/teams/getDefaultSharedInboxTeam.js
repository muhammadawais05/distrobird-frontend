const getDefaultSharedInboxTeam =
  () =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      return response.data.data;
    }
    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const organizationId = getState().auth.organization.id;
      const response = await api.get(`/organizations/${organizationId}/teams/default_shared_inbox_team`);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default getDefaultSharedInboxTeam;
