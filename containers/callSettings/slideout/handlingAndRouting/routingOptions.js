import PropTypes from "prop-types";
import { Field, FormSpy } from "react-final-form";
import { useMemo, useCallback } from "react";

import {
  CHOOSE_CALLS_FIXED_ORDER_RANKING,
  CHOOSE_CALLS_ROUND_ROBIN_RANKING,
  CHOOSE_CALLS_LONGEST_IDLE_RANKING
} from "../../../../config/ability/constants";
import Image from "../../../../components/image";
import { checkMemberCan } from "../../../common/can/member";
import RadioInput from "../../../../components/inputs/radioInput";
import tooltipIconImage from "../../../../public/images/tooltip-icon.svg";
import icons8BuyUpgradeImage from "../../../../public/images/icons8-buy-upgrade.svg";
import FeatureUpgradeTrigger1 from "../../../../components/payment/featureUpgradeTrigger1";

const Routing = ({ auth, openOrderingModal }) => {
  const fixedOrderAllowed = useMemo(() => {
    return checkMemberCan({
      auth,
      permissionType: "license",
      actions: [CHOOSE_CALLS_FIXED_ORDER_RANKING]
    });
  }, [auth]);

  const roundRobinAllowed = useMemo(() => {
    return checkMemberCan({
      auth,
      permissionType: "license",
      actions: [CHOOSE_CALLS_ROUND_ROBIN_RANKING]
    });
  }, [auth]);

  const longestIdleAllowed = useMemo(() => {
    return checkMemberCan({
      auth,
      permissionType: "license",
      actions: [CHOOSE_CALLS_LONGEST_IDLE_RANKING]
    });
  }, [auth]);

  const renderUpgradeTrigger = useCallback(
    (permissionKey) => (
      <FeatureUpgradeTrigger1
        permissionValue
        productKey="voice"
        featureKey="call_routing"
        permissionKey={permissionKey}
        title="Upgrade to unlock call routing options and more"
      />
    ),
    []
  );

  return (
    <>
      <hr className="settings-divider" />
      <div className="input-group">
        <label className="input-label">
          <div className="label-text">Select Routing Option</div>
          <div className="tooltip-group ">
            <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
            <div className="tooltip-content">
              Specify how calls will be routed to the members of this team.
              <div className="tooltip-content-ext" />
            </div>
          </div>
        </label>
        <div className="radio-button-group y-axis">
          <div className="radio-button-wrapper">
            <Field
              type="radio"
              name="route_mode"
              value="longest_idle"
              component={RadioInput}
              className="radio-button"
              disabled={!longestIdleAllowed}
              renderLabel={(onLabelClick) => {
                return (
                  <label
                    aria-label="label"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onLabelClick();
                    }}
                    className="radio-button-label upgrade-dropdown"
                  >
                    <span className={longestIdleAllowed ? "" : "opacity-h"}>Longest Idle</span>
                    {!longestIdleAllowed && (
                      <div className="upgrade-container">
                        <Image alt="" src={icons8BuyUpgradeImage} />
                        {renderUpgradeTrigger("longest_idle_call_routing_allowed")}
                      </div>
                    )}
                  </label>
                );
              }}
            />
          </div>
          <div className="radio-button-wrapper">
            <Field
              type="radio"
              name="route_mode"
              value="fixed_order"
              component={RadioInput}
              className="radio-button"
              disabled={!fixedOrderAllowed}
              renderLabel={(onLabelClick) => {
                return (
                  <label aria-label="label" onClick={onLabelClick} className="radio-button-label upgrade-dropdown">
                    <span className={fixedOrderAllowed ? "" : "opacity-h"}>Fixed order</span>
                    {!fixedOrderAllowed && (
                      <div className="upgrade-container">
                        <Image alt="" src={icons8BuyUpgradeImage} />
                        {renderUpgradeTrigger("longest_idle_call_routing_allowed")}
                      </div>
                    )}
                  </label>
                );
              }}
            />
          </div>
          <div className={`input-sub-group offset${fixedOrderAllowed ? "" : " opacity-h"}`}>
            <p className={fixedOrderAllowed ? "" : "opacity-h"}>
              Call are assigned to agents individually based on the same fixed order
            </p>
            <FormSpy subscription={{ values: true }}>
              {({ values }) =>
                values.route_mode === "fixed_order" ? (
                  <a className="form-link addition" onClick={() => openOrderingModal("calls_fixed_order_ranking")}>
                    Set/edit order
                  </a>
                ) : null
              }
            </FormSpy>
          </div>
          <div className="radio-button-wrapper">
            <Field
              type="radio"
              name="route_mode"
              value="round_robin"
              component={RadioInput}
              className="radio-button"
              disabled={!roundRobinAllowed}
              renderLabel={(onLabelClick) => {
                return (
                  <label aria-label="label" onClick={onLabelClick} className="radio-button-label upgrade-dropdown">
                    <span className={roundRobinAllowed ? "" : "opacity-h"}>Round robin</span>
                    {!roundRobinAllowed && (
                      <div className="upgrade-container">
                        <Image alt="" src={icons8BuyUpgradeImage} />
                        {renderUpgradeTrigger("round_robin_call_routing_allowed")}
                      </div>
                    )}
                  </label>
                );
              }}
            />
          </div>
          <div className={`input-sub-group offset${roundRobinAllowed ? "" : " opacity-h"}`}>
            <p className={roundRobinAllowed ? "" : "opacity-h"}>
              Call are assigned to agents individually based on the same round robin order
            </p>
            <FormSpy subscription={{ values: true }}>
              {({ values }) =>
                values.route_mode === "round_robin" ? (
                  <a className="form-link addition" onClick={() => openOrderingModal("calls_round_robin_ranking")}>
                    Set/edit order
                  </a>
                ) : (
                  <></>
                )
              }
            </FormSpy>
          </div>
          <div className="radio-button-wrapper">
            <Field
              type="radio"
              name="route_mode"
              value="simultaneous"
              component={RadioInput}
              className="radio-button"
              renderLabel={(onLabelClick) => {
                return (
                  <label aria-label="label" onClick={onLabelClick} className="radio-button-label upgrade-dropdown">
                    <span>Simultaneous</span>
                  </label>
                );
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

Routing.propTypes = {
  openOrderingModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Routing;
