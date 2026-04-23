import * as constants from "../../constants/featureUpgradeModal";

const featureUpgradeModalReducer = (state = constants.INITIAL_STATE, action) => {
  switch (action.type) {
    case constants.OPEN_FEATURE_UPGRADE_MODAL:
      return { ...state, ...action.payload, open: true };
    case constants.CLOSE_FEATURE_UPGRADE_MODAL:
      return { ...constants.INITIAL_STATE };
    default:
      return state;
  }
};

export default featureUpgradeModalReducer;
