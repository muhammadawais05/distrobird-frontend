import { normalizeData } from "../../lib/object";
import { CREATED_USER } from "../../constants/auth";
import { UPDATE_BALANCE } from "../../constants/balance";
import { SET_ORGANIZATION_STAT } from "../../constants/organizationStat";

const getCurrentUser =
  (url) =>
  async (dispatch, _getState, { api }) => {
    function onSuccess(response) {
      const data = normalizeData(response);

      const payload = {
        user: data.user ? Object.values(data.user)[0] : null,
        member: data.member ? Object.values(data.member)[0] : null,
        organization: data.organization ? Object.values(data.organization)[0] : null
      };

      dispatch({ type: CREATED_USER, payload });

      if (payload.organization)
        dispatch({
          type: UPDATE_BALANCE,
          payload: {
            updated_at: Date.now(),
            balance: payload.organization.attributes.acct_balance
          }
        });

      if (data.organization_stat)
        dispatch({ type: SET_ORGANIZATION_STAT, payload: Object.values(data.organization_stat)[0].attributes });

      return data;
    }

    function onError(error) {
      // dispatch({ type: "ERROR_GENERATED", error });
      return Promise.reject(error.response);
    }

    try {
      const response = await api.get(url);
      return onSuccess(response);
    } catch (error) {
      console.log("asdasdasdsa");
      return onError(error);
    }
  };

export default getCurrentUser;
