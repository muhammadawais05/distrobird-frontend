import PropTypes from "prop-types";
import { connect } from "react-redux";

import Image from "../image";
import icons8BuyUpgradeImage from "../../public/images/icons8-buy-upgrade.svg";
import updateFeatureUpgradeModal from "../../actions/organizations/updateFeatureUpgradeModal";

const FeatureUpgradeTrigger = ({
  title,
  productKey,
  featureKey,
  permissionKey,
  permissionValue,
  updateFeatureUpgradeModal
}) => {
  return (
    <div className="upgrade-box">
      <h3>
        &nbsp;
        <Image src={icons8BuyUpgradeImage} alt="" />
        <span>Upgrade to unlock this feature</span>
      </h3>
      <p>{title}</p>
      <button
        type="button"
        onClick={() => {
          updateFeatureUpgradeModal({
            title,
            featureKey,
            productKey,
            permissionKey,
            permissionValue
          });
        }}
        className="button is-fullwidth is-rounded is-success"
      >
        Get feature
      </button>
    </div>
  );
};

FeatureUpgradeTrigger.defaultProps = {
  productKey: undefined
};

FeatureUpgradeTrigger.propTypes = {
  productKey: PropTypes.string,
  permissionValue: PropTypes.oneOfType([PropTypes.bool, PropTypes.string, PropTypes.number]).isRequired,
  title: PropTypes.string.isRequired,
  featureKey: PropTypes.string.isRequired,
  permissionKey: PropTypes.string.isRequired,
  updateFeatureUpgradeModal: PropTypes.func.isRequired
};

export default connect(null, {
  updateFeatureUpgradeModal
})(FeatureUpgradeTrigger);
