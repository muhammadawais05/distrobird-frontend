import * as constants from "../../constants/billingUpgradeModal";

const updateBillingUpgradeModal = ({ open }) => async (
  dispatch,
  getState,
  { api }
) => {
  function openModal() {
    return {
      type: constants.OPEN_BILLING_UPGRADE_MODAL,
      payload: { open: true }
    };
  }

  function closeModal() {
    return {
      type: constants.CLOSE_BILLING_UPGRADE_MODAL,
      payload: { open: false }
    };
  }
  dispatch(open ? openModal() : closeModal());
};

export default updateBillingUpgradeModal;
