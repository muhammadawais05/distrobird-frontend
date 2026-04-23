const AddMemberInbox =
  (params) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      return response;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const { member, organization } = getState().auth;
      const response = await api.put(`organizations/${organization.id}/members/${member.id}/add_email_inbox`, params);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default AddMemberInbox;
