// Note: this should not be used with swr

const getSourceables = (params) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return response.data;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.get(
      `/organizations/${getState().auth.organization.id}/sourceables`,
      {
        params
      }
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default getSourceables;
