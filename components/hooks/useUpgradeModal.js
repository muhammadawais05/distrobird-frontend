import dayjs from "dayjs";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { checkMemberCan } from "../../containers/common/can/member";
import { EDIT_BILLING_DETAILS } from "../../config/ability/constants";
import { OPEN_BILLING_UPGRADE_MODAL } from "../../constants/billingUpgradeModal";

const EDIT_ACTIONS = [EDIT_BILLING_DETAILS];

const useUpgradeModal = () => {
  const dispatch = useDispatch();

  const auth = useSelector((state) => state.auth);
  const organizationStat = useSelector((state) => state.organizationStat);

  useEffect(() => {
    if (auth.organization) {
      const { organization } = auth;

      const trialEndDate = dayjs(organization.attributes.created_at).add(organizationStat.trial_days_count, "day");

      if (
        trialEndDate.isBefore(dayjs()) &&
        organizationStat.platform_subscriptions_count <= 0 &&
        !organization.attributes.on_free_plan &&
        checkMemberCan({ auth, actions: EDIT_ACTIONS })
      ) {
        dispatch({
          payload: { open: true },
          type: OPEN_BILLING_UPGRADE_MODAL
        });
      }
    }
  }, [auth, dispatch, organizationStat.platform_subscriptions_count, organizationStat.trial_days_count]);
};

export default useUpgradeModal;
