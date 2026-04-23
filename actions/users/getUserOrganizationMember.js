import authCleanup from "../../lib/authCleanup";
import { normalizeData } from "../../lib/object";
import { SET_ORGANIZATION_STAT } from "../../constants/organizationStat";
import { ORGANIZATION_CREATED, CLEAR_WORSKPACE } from "../../constants/auth";
import { setAuthInfo } from "../../lib/authOperations";

const getUserOrganizationMember =
  (params) =>
  async (dispatch, getState, { api }) => {
    function onSuccess(response) {
      const data = normalizeData(response);
      const user = Object.values(data.user)[0];
      const member = Object.values(data.member)[0];
      const organization = Object.values(data.organization)[0];
      const organizationStat = Object.values(data.organization_stat)[0];

      // 1. wipe telnyx, pubnub etc
      authCleanup();

      // clear redux
      dispatch({ type: CLEAR_WORSKPACE });

      dispatch({ type: SET_ORGANIZATION_STAT, payload: organizationStat.attributes });

      dispatch({
        type: ORGANIZATION_CREATED,
        payload: { user, member, organization }
      });

      setAuthInfo(response.headers, { memberId: member.id });

      return { organization, organizationStat };
    }

    function onError(error) {
      return Promise.reject(error.response);
    }

    try {
      const { id } = getState().auth.user;
      const response = await api.get(`/users/${id}/user_organization_member`, {
        params
      });
      return onSuccess(response);
    } catch (error) {
      return onError(error);
    }
  };

export default getUserOrganizationMember;
