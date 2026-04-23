import { normalizeData } from "../../lib/object";
import { ORGANIZATION_CREATED } from "../../constants/auth";

const acceptInvitation = (values) => async (dispatch, getState, { api }) => {
  const { organizationId, ...params } = values;
  function onSuccess(response) {
    const data = normalizeData(response);
    const organization = Object.values(data.organization)[0];
    dispatch({
      type: ORGANIZATION_CREATED,
      payload: {
        organization,
        user: Object.values(data.user)[0],
        member: Object.values(data.member)[0]
      }
    });
    return response;
  }

  function onError(error) {
    return Promise.reject(error.response);
  }

  try {
    const response = await api.put(`organizations/${organizationId}/invitations/accept`, params);
    return onSuccess(response);
  } catch (error) {
    return onError(error);
  }
};

export default acceptInvitation;
