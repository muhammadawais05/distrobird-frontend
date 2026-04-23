import * as constants from "../constants/balance";

const balanceReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.UPDATE_BALANCE:
      if (!state.updated_at || action.payload.updated_at > state.updated_at) {
        return { ...state, ...action.payload };
      }
      return state;
    case constants.TOGGLE_ADD_CREDIT_MODAL:
      return { ...state, add_credit: !state.add_credit };
    default:
      return state;
  }
};

export default balanceReducer;
