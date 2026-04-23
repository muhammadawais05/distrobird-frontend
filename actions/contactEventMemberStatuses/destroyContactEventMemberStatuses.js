const destroyContactEventMemberStatuses = (ids) => async (_dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${organizationId}/contact_event_member_statuses/destroy_contact_event_member_statuses`,
      {
        data: { ids }
      }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyContactEventMemberStatuses;
