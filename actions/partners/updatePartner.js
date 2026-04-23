import { normalizeData } from "../../lib/object";

const updatePartner = (values) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, partner } = values;
    const response = await api.put(`admin/partners/${id}`, partner);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updatePartner;
