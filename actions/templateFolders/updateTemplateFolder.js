import { normalizeData } from "../../lib/object";

const updateTemplateFolder = (data) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const organizationId = getState().auth.organization.id;
    const { id, ...rest } = data;
    const response = await api.put(
      `/organizations/${organizationId}/template_folders/${id}`,
      rest
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateTemplateFolder;
