const ConfirmBackupCode =
  (params) =>
  async (_dispatch, _getState, { api }) => {
    try {
      const response = await api.post("/auth/confirm_backup_code", params);
      return response;
    } catch (error) {
      return Promise.reject(error.response);
    }
  };

export default ConfirmBackupCode;
