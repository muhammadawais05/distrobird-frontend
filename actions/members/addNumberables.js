import { normalizeData } from "../../lib/object";

const addNumberables = (data) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    const res = normalizeData(response);
    return { number: res.number, number_group: res.number_group };
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const { id, ...rest } = data;
    const organizationId = getState().auth.organization.id;
    const response = await api.post(
      `/organizations/${organizationId}/members/${id}/add_numberables`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default addNumberables;
