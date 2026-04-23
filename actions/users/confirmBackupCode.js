const ConfirmBackupCode = params => async (_dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const id = getState().auth.user.id;
    const response = await api.post(`/users/${id}/confirm_backup_code`, params);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default ConfirmBackupCode;
