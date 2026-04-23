import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useCallback } from "react";

import Image from "../../../../components/image";
import { checkMemberCan } from "../../../common/can/member";
import RadioInput from "../../../../components/inputs/radioInput";
import NumberInput from "../../../../components/inputs/numberInput";
import { ALLOW_ACW_OVERRIDE } from "../../../../config/ability/constants";
import AnimationWrapper from "../../../common/animations/animationWrapper";
import CollapsibleWrapper from "../../../common/animations/collapsibleWrapper";
import icons8BuyUpgradeImage from "../../../../public/images/icons8-buy-upgrade.svg";
import FeatureUpgradeTrigger from "../../../../components/payment/featureUpgradeTrigger1";

const overrideOptions = ["Yes", "No"];
const overrideActions = [ALLOW_ACW_OVERRIDE];

const Acw = ({ auth, values }) => {
  const canAllowAcwOverride = checkMemberCan({
    auth,
    actions: overrideActions
  });

  const renderUpgradeTrigger = useCallback(
    () => (
      <FeatureUpgradeTrigger
        permissionValue
        featureKey="acw"
        productKey="voice"
        permissionKey="acw_override_allowed"
        title="Upgrade to allow acw override"
      />
    ),
    []
  );

  return (
    <>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">Time Allowed For ACW (minutes)</span>
        </label>
        <p className="input-info-text">
          After Call Work (ACW) allows additional time for team members to complete any task associated with the just
          concluded call without receiving new calls
        </p>
        <div className="static-input-group">
          <Field
            isInteger
            name="acw_time"
            component={NumberInput}
            className="input-text static-right"
            validate={(value) => (value ? undefined : "    ")}
          />
          <div className="static-content right">mins</div>
        </div>
      </div>
      <div className="input-group">
        <label className="input-label upgrade-dropdown">
          <span className={`label-text${canAllowAcwOverride ? "" : " opacity-h"}`}>
            Enable Override on Time Allowed For ACW
          </span>
          {!canAllowAcwOverride && (
            <div className="upgrade-container">
              <Image alt="" src={icons8BuyUpgradeImage} />
              {renderUpgradeTrigger()}
            </div>
          )}
        </label>
        <p className="input-info-text">Enabling override allows team members to stay in acw</p>
        <div className="radio-button-group">
          {overrideOptions.map((option) => (
            <div className="radio-button-wrapper" key={option}>
              <Field
                type="radio"
                value={option}
                label={option}
                component={RadioInput}
                className="radio-button"
                disabled={!canAllowAcwOverride}
                name="enable_acw_time_override"
                labelClassName={`radio-button-label${canAllowAcwOverride ? "" : " opacity-h"}`}
              />
            </div>
          ))}
        </div>
        <AnimationWrapper>
          {values.enable_acw_time_override === "Yes" ? (
            <CollapsibleWrapper wrapperClassName="input-sub-group">
              <label className="input-label">Maximum ACW override time</label>
              <div className="static-input-group">
                <Field
                  isInteger
                  component={NumberInput}
                  name="max_acw_override_time"
                  className="input-text static-right"
                />
                <div className="static-content right">mins</div>
              </div>
            </CollapsibleWrapper>
          ) : null}
        </AnimationWrapper>
      </div>
    </>
  );
};

Acw.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default Acw;
