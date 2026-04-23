import { UPDATE_ORGANIZATION_STAT } from "../../../constants/organizationStat";

const updateOrganizationStat =
  (payload) =>
  async (dispatch, getState, { api }) => {
    dispatch({ payload, type: UPDATE_ORGANIZATION_STAT });
  };

export default updateOrganizationStat;
