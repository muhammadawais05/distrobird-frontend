import * as constants from "../../constants/assignables";
import { combineResourceObjects } from "../../lib/object";

// TODO: use this where we fetch member data
// NOTE: send in normalized data
const memberReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.UPDATE_STORE_ASSIGNABLES: {
      const obj = { ...state };

      if (action.payload.teams) obj.teams = combineResourceObjects(state.teams, action.payload.teams);
      if (action.payload.members) obj.members = combineResourceObjects(state.members, action.payload.members);

      return obj;
    }
    default:
      return state;
  }
};

export default memberReducer;
