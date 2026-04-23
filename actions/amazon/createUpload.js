import axios from "axios";

const uploadToS3 = (url, file, options) => async () => {
  function onSuccess(response) {
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await axios.put(url, file, options);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default uploadToS3;
