import { normalizeData } from "../../lib/object";

const updateTemplate = ({ id, ...data }) => async (
  dispatch,
  getState,
  { api }
) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const response = await api.put(
      `/organizations/${organizationId}/templates/${id}`,
      data
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateTemplate;
