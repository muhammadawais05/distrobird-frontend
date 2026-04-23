import * as constants from "../../constants/billingUpgradeModal";

const billingUpgradeModalReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.OPEN_BILLING_UPGRADE_MODAL:
      return { ...state, ...action.payload };
    case constants.CLOSE_BILLING_UPGRADE_MODAL:
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export default billingUpgradeModalReducer;
