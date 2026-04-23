const getGooglePlacePredictions =
  (query, countryCodes = undefined) =>
  async (_dispatch, _getState, { api }) => {
    function onSuccess(response) {
      return response.data;
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const params = { query };
      if (countryCodes) params.country_codes = countryCodes;
      const response = await api.get("/google_place_predictions", { params });
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default getGooglePlacePredictions;
