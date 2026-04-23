import { normalizeData } from "../../lib/object";

const destroyGroupPeople = (values) => async (dispatch, getState, { api }) => {
  function onSuccess(response) {
    return normalizeData(response);
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const orgId = getState().auth.organization.id;
    const response = await api.delete(`/organizations/${orgId}/group_people/destroy_group_people`, { data: values });

    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default destroyGroupPeople;
