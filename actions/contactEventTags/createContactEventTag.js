import { normalizeData } from "../../lib/object";

const createContactEventTag = values => async (
  _dispatch,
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
    const response = await api.post(
      `/organizations/${organizationId}/contact_event_tags`,
      values
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default createContactEventTag;
