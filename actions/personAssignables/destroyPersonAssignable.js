const destroyPersonAssignable =
  (id) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      return response;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const orgId = getState().auth.organization.id;
      const response = await api.delete(`/organizations/${orgId}/person_assignables/${id}`);

      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default destroyPersonAssignable;
