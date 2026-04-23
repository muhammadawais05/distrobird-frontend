import PropTypes from "prop-types";
import { connect } from "react-redux";

import updateFeatureUpgradeModal from "../../actions/organizations/updateFeatureUpgradeModal";

const FeatureUpgradeTrigger1 = ({
  title,
  productKey,
  featureKey,
  permissionKey,
  permissionValue,
  tooltipClassName,
  containerClassName,
  updateFeatureUpgradeModal
}) => {
  return (
    <div className={`upgrade-dropdown-content ${containerClassName || ""} ${tooltipClassName || ""}`}>
      <div className="upgrade-dropdown-body">
        <h3>Upgrade to unlock this feature</h3>
        <p>{title}</p>
      </div>

      <div className="upgrade-dropdown-footer">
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
          className="button is-fullwidth is-rounded is-success upgrade-btn"
        >
          <b>Get feature</b>
        </button>
      </div>
    </div>
  );
};

FeatureUpgradeTrigger1.defaultProps = {
  tooltipClassName: "",
  productKey: undefined,
  containerClassName: ""
};

FeatureUpgradeTrigger1.propTypes = {
  productKey: PropTypes.string,
  tooltipClassName: PropTypes.string,
  title: PropTypes.string.isRequired,
  containerClassName: PropTypes.string,
  featureKey: PropTypes.string.isRequired,
  permissionKey: PropTypes.string.isRequired,
  updateFeatureUpgradeModal: PropTypes.func.isRequired,
  permissionValue: PropTypes.oneOfType([PropTypes.bool, PropTypes.string, PropTypes.number]).isRequired
};

export default connect(null, {
  updateFeatureUpgradeModal
})(FeatureUpgradeTrigger1);
