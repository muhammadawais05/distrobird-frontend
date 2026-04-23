const destroyCallPurposes = ids => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${organizationId}/call_purposes/destroy_call_purposes`,
      {
        data: { ids }
      }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyCallPurposes;
