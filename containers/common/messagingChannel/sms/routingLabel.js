import PropTypes from "prop-types";

import Image from "../../../../components/image";
import icons8BuyUpgradeImage from "../../../../public/images/icons8-buy-upgrade.svg";
import FeatureUpgradeTrigger1 from "../../../../components/payment/featureUpgradeTrigger1";

const RoutingLabel = ({ onLabelClick, option, permitted }) => {
  return (
    <label
      onClick={onLabelClick}
      className={`radio-button-label upgrade-dropdown ${option.toolTip ? "has-tooltip" : ""}`}
    >
      <span className={permitted ? "" : "opacity-h"}>{option.label}</span>
      {!permitted && (
        <div className="upgrade-container">
          <Image alt="" src={icons8BuyUpgradeImage} />

          <FeatureUpgradeTrigger1
            permissionValue
            productKey="voice"
            featureKey="sms_routing"
            permissionKey={option.permissionKey}
            title="Upgrade to unlock sms routing options and more"
          />
        </div>
      )}
      {option.toolTip ? (
        <div className="tooltip-group">
          <Image alt="tooltip icon" className="tooltip-icon" src={icons8BuyUpgradeImage} />
          <div className="tooltip-content">
            {option.toolTip}
            <div className="tooltip-content-ext" />
          </div>
        </div>
      ) : null}
    </label>
  );
};

RoutingLabel.propTypes = {
  permitted: PropTypes.bool.isRequired,
  onLabelClick: PropTypes.func.isRequired,
  option: PropTypes.instanceOf(Object).isRequired
};

export default RoutingLabel;
