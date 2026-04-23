import { normalizeData } from "../../lib/object";

const updateBillingContact = (values) => async (
  dispatch,
  getState,
  { api }
) => {
  const { id, ...params } = values;
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  const orgId = getState().auth.organization.id;

  try {
    const response = await api.put(
      `/organizations/${orgId}/billing_contacts/${id}`,
      params
    );
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default updateBillingContact;
