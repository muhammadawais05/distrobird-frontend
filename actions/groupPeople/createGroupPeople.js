import getPath from "../../config/url";
import { normalizeData } from "../../lib/object";

const createGroupPeople =
  (values) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      return normalizeData(response);
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const orgId = getState().auth.organization.id;
      const response = await api.post(
        getPath("groupPeoplePath", {
          organization_id: orgId
        }).as,
        values
      );
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default createGroupPeople;
