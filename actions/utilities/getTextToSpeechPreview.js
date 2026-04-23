const getTextToSpeechPreview =
  (params) =>
  async (_dispatch, _getState, { api }) => {
    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const response = await api.get("/text_to_speech_preview", { params, responseType: "blob" });
      return response;
    } catch (error) {
      return onError(error);
    }
  };

export default getTextToSpeechPreview;
