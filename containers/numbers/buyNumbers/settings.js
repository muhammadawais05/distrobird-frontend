import PropTypes from "prop-types";
import { useMemo } from "react";
import { Field } from "react-final-form";

import Image from "../../../components/image";
import { numberWithCommas } from "../../../lib/number";
import { checkMemberCan } from "../../common/can/member";
import RadioInput from "../../../components/inputs/radioInput";
import AssignablesSearch from "../../assignable/assignablesSearch";
import tooltipIconImage from "../../../public/images/tooltip-icon.svg";
import NumberGroupsSearch from "../../numberGroups/list/numberGroupsSearch";
import { ASSIGN_OR_UNASSIGN_NUMBERABLES, ADD_OR_REMOVE_NUMBERS_FROM_GROUP } from "../../../config/ability/constants";

const ASSIGN_ACTIONS = [ASSIGN_OR_UNASSIGN_NUMBERABLES];
const NUMBER_GROUP_SEARCH_PARAMS = { type: "for_like_name" };
const ADD_TO_GROUP_ACTIONS = [ADD_OR_REMOVE_NUMBERS_FROM_GROUP];

const BuyNumbersSettings = ({
  free,
  auth,
  online,
  values,
  searching,
  submitting,
  checkedItems,
  handleSubmit,
  getCheckedIds,
  numberPayload,
  hasValidationErrors
}) => {
  const canAddOrRemoveFromGroup = checkMemberCan({
    auth,
    actions: ADD_TO_GROUP_ACTIONS
  });
  const canAssignOrUnassign = checkMemberCan({ auth, actions: ASSIGN_ACTIONS });

  // NOTE: checkedItems is added to dependencies to re-calculate totalPrice when items are checked/unchecked
  const totalPrice = useMemo(() => {
    return getCheckedIds().reduce((sum, num) => sum + numberPayload.payload[num].nrc, 0);
  }, [getCheckedIds, numberPayload.payload, checkedItems]);

  return (
    <div className="buy-numbers-side-content-container">
      <div className="buy-numbers-side-content">
        <div className="buy-numbers-side-content-body">
          {!free && (
            <>
              <div className="buy-numbers-price-details">
                <div className="buy-numbers-price-container">
                  <span className="buy-numbers-price-label">Quantity</span>
                  <span className="buy-numbers-price-value">{checkedItems.size}</span>
                </div>
                <div className="buy-numbers-price-label-main">
                  <span className="buy-numbers-price-label">Total Cost</span>
                  <span className="buy-numbers-price-value">{numberWithCommas(totalPrice, "USD", 2)}</span>
                </div>
              </div>
              <div className="radio-button-wrapper">
                <Field
                  type="radio"
                  value="assignable"
                  component={RadioInput}
                  name="assign_to_entity"
                  className="radio-button"
                  renderLabel={(onLabelClick) => (
                    <label className="radio-button-label" onClick={onLabelClick}>
                      <span>Assign to a team or teammate</span>
                      <div className="tooltip-group centered slim">
                        <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                        <div className="tooltip-content">
                          Assign the numbers you buy to a team or member right away.
                          <div className="tooltip-content-ext" />
                        </div>
                      </div>
                    </label>
                  )}
                />

                {values.assign_to_entity === "assignable" && (
                  <div className="input-group-wrapper">
                    <div className="input-group inset">
                      <Field
                        usePortal
                        clearable
                        searchable
                        auth={auth}
                        online={online}
                        name="assignable"
                        className="select-option"
                        component={AssignablesSearch}
                        placeholder="Select assignee"
                        disabled={!canAssignOrUnassign}
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="radio-button-wrapper divided">
                <Field
                  type="radio"
                  value="number_group"
                  component={RadioInput}
                  name="assign_to_entity"
                  className="radio-button"
                  renderLabel={(onLabelClick) => (
                    <label className="radio-button-label" onClick={onLabelClick}>
                      <span>Add to number group</span>
                      <div className="tooltip-group centered">
                        <Image className="tooltip-icon" src={tooltipIconImage} alt="tooltip icon" />
                        <div className="tooltip-content">
                          Add the numbers you buy to a number group to help get things organized.
                          <div className="tooltip-content-ext" />
                        </div>
                      </div>
                    </label>
                  )}
                />

                {values.assign_to_entity === "number_group" && (
                  <div className="input-group inset">
                    <Field
                      usePortal
                      clearable
                      searchable
                      auth={auth}
                      online={online}
                      name="number_group_id"
                      className="select-option"
                      component={NumberGroupsSearch}
                      placeholder="Select number group"
                      params={NUMBER_GROUP_SEARCH_PARAMS}
                      disabled={!canAddOrRemoveFromGroup}
                    />
                  </div>
                )}
              </div>
            </>
          )}
          <div className="buy-numbers-select-group">
            <div className="input-group for-buy-numbers">
              <button
                type="button"
                onClick={handleSubmit}
                className={`button buy-numbers is-link${submitting ? " is-loading-custom" : ""}`}
                disabled={!online || searching || submitting || !checkedItems.size || hasValidationErrors}
              >
                {free ? "Continue" : "Buy number(s)"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

BuyNumbersSettings.propTypes = {
  free: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  searching: PropTypes.bool.isRequired,
  submitting: PropTypes.bool.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  hasValidationErrors: PropTypes.bool.isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  numberPayload: PropTypes.instanceOf(Object).isRequired
};

export default BuyNumbersSettings;
