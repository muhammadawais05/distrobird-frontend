const getSavedLists = data => async (dispatch, getState, { api }) => {
  const onSuccess = response => {
    return response;
  };

  const onError = error => {
    return Promise.reject(error.response);
  };

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.get(
      `/organizations/${orgId}/ngp_van/saved_lists`,
      {
        params: {
          ngp_van_type: data.ngp_van_type,
          saved_list_params: data.newSavedListParams
        }
      }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getSavedLists;
