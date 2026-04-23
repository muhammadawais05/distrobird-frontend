import { useMemo, useCallback } from "react";

import { checkMemberCan } from "../../../containers/common/can/member";
import { ADD_CAMPAIGN_EXCLUSIONS } from "../../../config/ability/constants";

import Image from "../../image";
import FeatureUpgradeTrigger1 from "../../payment/featureUpgradeTrigger1";
import icons8BuyUpgradeImage from "../../../public/images/icons8-buy-upgrade.svg";

const useSequencePermission = ({ auth }) => {
  const exclusionsAllowed = useMemo(() => {
    return checkMemberCan({ auth, actions: [ADD_CAMPAIGN_EXCLUSIONS] });
  }, [auth]);

  const renderUpgradeTrigger = useCallback(
    () => (
      <div className="upgrade-container">
        <Image src={icons8BuyUpgradeImage} alt="" />
        <FeatureUpgradeTrigger1
          permissionValue
          featureKey="exclusions"
          tooltipClassName="right"
          title="Upgrade to add exclusions"
          productKey="campaigns_and_sequences"
          permissionKey="campaign_exclusions_allowed"
        />
      </div>
    ),
    []
  );

  return { exclusionsAllowed, renderUpgradeTrigger };
};

export default useSequencePermission;
