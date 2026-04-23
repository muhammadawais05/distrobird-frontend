import * as constants from "../../constants/featureUpgradeModal";

const updateFeatureUpgradeModal = (payload) => async (
  dispatch,
  getState,
  { api }
) => {
  function openModal() {
    return {
      payload,
      type: constants.OPEN_FEATURE_UPGRADE_MODAL
    };
  }

  function closeModal() {
    return { type: constants.CLOSE_FEATURE_UPGRADE_MODAL };
  }
  dispatch(payload ? openModal() : closeModal());
};

export default updateFeatureUpgradeModal;
