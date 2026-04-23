const createEmailInboxAssignable =
  (values) =>
  async (_dispatch, getState, { api }) => {
    function onSuccess(response) {
      return response;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const orgId = getState().auth.organization.id;
      const res = await api.post(`/organizations/${orgId}/email_inbox_assignables`, values);
      return onSuccess(res);
    } catch (error) {
      return onError(error);
    }
  };

export default createEmailInboxAssignable;
