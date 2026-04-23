import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useMemo, useCallback } from "react";

import Image from "../../../../../../components/image";
import { checkMemberCan } from "../../../../../common/can/member";
import RadioInput from "../../../../../../components/inputs/radioInput";
import icons8BuyUpgradeImage from "../../../../../../public/images/icons8-buy-upgrade.svg";
import { CHOOSE_MEMBER_SMART_SEND_MODE } from "../../../../../../config/ability/constants";
import FeatureUpgradeTrigger1 from "../../../../../../components/payment/featureUpgradeTrigger1";

const SmartSend = ({ auth }) => {
  const memberSmartSendModeAllowed = useMemo(() => {
    return checkMemberCan({
      auth,
      permissionType: "license",
      actions: [CHOOSE_MEMBER_SMART_SEND_MODE]
    });
  }, [auth]);

  const renderUpgradeTrigger = useCallback(
    () => (
      <FeatureUpgradeTrigger1
        permissionValue
        featureKey="smart_send"
        productKey="campaigns_and_sequences"
        permissionKey="member_smart_send_allowed"
        title="Upgrade to unlock team member smart send"
      />
    ),
    []
  );

  return (
    <div className="input-group">
      <label className="input-label">
        <div className="label-text">Smart send</div>
      </label>
      <div className="input-group">
        <div className="radio-button-group y-axis">
          <div className="radio-button-wrapper">
            <Field
              type="radio"
              value="source"
              name="smart_send"
              component={RadioInput}
              className="radio-button"
              renderLabel={(onLabelClick) => (
                <label onClick={onLabelClick} className="radio-button-label">
                  <span>Last source</span>
                </label>
              )}
            />
          </div>
          <div className="radio-button-wrapper">
            <Field
              type="radio"
              value="member"
              name="smart_send"
              component={RadioInput}
              className="radio-button"
              disabled={!memberSmartSendModeAllowed}
              renderLabel={(onLabelClick) => (
                <label
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onLabelClick();
                  }}
                  className="radio-button-label upgrade-dropdown"
                >
                  <span className={memberSmartSendModeAllowed ? "" : "opacity-h"}>Last team member</span>
                  {!memberSmartSendModeAllowed && (
                    <div className="upgrade-container">
                      <Image alt="" src={icons8BuyUpgradeImage} />
                      {renderUpgradeTrigger()}
                    </div>
                  )}
                </label>
              )}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

SmartSend.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired
};

export default SmartSend;
