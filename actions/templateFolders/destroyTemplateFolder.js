const destroyTemplateFolder = (data) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = data;
    const organizationId = getState().auth.organization.id;
    const response = await api.delete(
      `/organizations/${organizationId}/template_folders/${id}`,
      { params: rest }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyTemplateFolder;
