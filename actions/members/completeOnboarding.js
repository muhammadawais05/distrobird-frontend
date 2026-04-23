const completeOnboarding = (id) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    dispatch({ type: "ERROR_GENERATED", error });
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.post(
      `/organizations/${orgId}/members/${id}/complete_onboarding`
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default completeOnboarding;
