import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useMemo, useCallback } from "react";

import Image from "../../../../../../../components/image";
import { checkMemberCan } from "../../../../../../common/can/member";
import RadioInput from "../../../../../../../components/inputs/radioInput";
import tooltipIconImage from "../../../../../../../public/images/tooltip-icon.svg";
import { CHOOSE_CUSTOM_RUN_WINDOW } from "../../../../../../../config/ability/constants";
import icons8BuyUpgradeImage from "../../../../../../../public/images/icons8-buy-upgrade.svg";
import FeatureUpgradeTrigger1 from "../../../../../../../components/payment/featureUpgradeTrigger1";

const AvailabilityOptions = ({
  auth,
  validate,
  tooltipContent,
  availabilityText,
  availabilityOptions,
  availabilityFieldName
}) => {
  const customRunWindowAllowed = useMemo(() => {
    return checkMemberCan({
      auth,
      permissionType: "license",
      actions: [CHOOSE_CUSTOM_RUN_WINDOW]
    });
  }, [auth]);

  const renderUpgradeTrigger = useCallback(
    () => (
      <FeatureUpgradeTrigger1
        permissionValue
        featureKey="run_window"
        productKey="campaigns_and_sequences"
        title="Upgrade to unlock custom run window"
        permissionKey="custom_sending_window_allowed"
      />
    ),
    []
  );

  return (
    <>
      <label className="input-label">
        <span className="label-text">{availabilityText}</span>
        <div className="tooltip-group">
          <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
          <div className="tooltip-content">
            {tooltipContent}
            <div className="tooltip-content-ext" />
          </div>
        </div>
      </label>
      <div className="radio-button-group">
        {availabilityOptions.map((option) => {
          const disabled = option.value === "specific_hours" && !customRunWindowAllowed;
          return (
            <div key={option.value} className="radio-button-wrapper">
              <Field
                type="radio"
                validate={validate}
                disabled={disabled}
                value={option.value}
                component={RadioInput}
                className="radio-button"
                name={availabilityFieldName}
                renderLabel={(onLabelClick) => (
                  <label
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onLabelClick();
                    }}
                    className="radio-button-label upgrade-dropdown"
                  >
                    <span className={disabled ? "opacity-h" : ""}>{option.label}</span>
                    {disabled && (
                      <div className="upgrade-container">
                        <Image alt="" src={icons8BuyUpgradeImage} />
                        {renderUpgradeTrigger()}
                      </div>
                    )}
                  </label>
                )}
              />
            </div>
          );
        })}
      </div>
    </>
  );
};

AvailabilityOptions.propTypes = {
  validate: PropTypes.func.isRequired,
  tooltipContent: PropTypes.string.isRequired,
  availabilityText: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  availabilityFieldName: PropTypes.string.isRequired,
  availabilityOptions: PropTypes.instanceOf(Array).isRequired
};

export default AvailabilityOptions;
