import { normalizeData } from "../../lib/object";

const destroySequenceAssignable =
  (id) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      return normalizeData(response);
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const organizationId = getState().auth.organization.id;
      const response = await api.delete(`/organizations/${organizationId}/sequence_assignables/${id}`);
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default destroySequenceAssignable;
