import { useMemo, useCallback } from "react";

import { checkMemberCan } from "../../../containers/common/can/member";
import { CREATE_CAMPAIGN_VARIANTS } from "../../../config/ability/constants";

import Image from "../../image";
import FeatureUpgradeTrigger1 from "../../payment/featureUpgradeTrigger1";
import icons8BuyUpgradeImage from "../../../public/images/icons8-buy-upgrade.svg";

const useCampaignTemplatePermission = ({ auth }) => {
  const canAddVariant = useMemo(() => {
    return checkMemberCan({
      auth,
      actions: [CREATE_CAMPAIGN_VARIANTS]
    });
  }, [auth]);

  const renderVariantUpgradeTrigger = useCallback(() => {
    return (
      <div className="upgrade-container">
        <Image src={icons8BuyUpgradeImage} alt="" />
        <FeatureUpgradeTrigger1
          permissionValue
          featureKey="ab_testing"
          tooltipClassName="right"
          permissionKey="ab_testing_allowed"
          title="Upgrade to add more variants"
          productKey="campaigns_and_sequences"
        />
      </div>
    );
  }, []);

  return {
    canAddVariant,
    renderVariantUpgradeTrigger
  };
};

export default useCampaignTemplatePermission;
