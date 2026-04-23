import * as constants from "../../constants/organizationStat";

const organizationStatReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.SET_ORGANIZATION_STAT:
      return {
        ...state,
        ...action.payload
      };
    case constants.UPDATE_ORGANIZATION_STAT:
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export default organizationStatReducer;
