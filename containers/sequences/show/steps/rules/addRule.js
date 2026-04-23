import pluralize from "pluralize";
import PropTypes from "prop-types";
import { useMemo, useCallback, useState } from "react";

import RuleModal from "./modal";
import Image from "../../../../../components/image";
import { checkMemberCan } from "../../../../common/can/member";
import { secondsToDaysAndHours } from "../../../../../lib/dateUtil";
import { addIdToObjArray, isPresent } from "../../../../../lib/object";
import tooltipIconImage from "../../../../../public/images/tooltip-icon.svg";
import icons8BuyUpgradeImage from "../../../../../public/images/icons8-buy-upgrade.svg";
import { CREATE_STEP_RULE, EDIT_SEQUENCES } from "../../../../../config/ability/constants";
import FeatureUpgradeTrigger1 from "../../../../../components/payment/featureUpgradeTrigger1";

const emptyObject = {};

const CREATE_ACTIONS = [EDIT_SEQUENCES];

const AddRule = ({ auth, delay, online, sequence, lastStep, rulesCount, sequenceItem, updateStepsData }) => {
  const [openModal, setOpenModal] = useState(false);

  const canAddRule = useMemo(() => {
    return checkMemberCan({ auth, record: sequenceItem, actions: [CREATE_STEP_RULE] });
  }, [auth, sequenceItem]);

  const getDisplay = () => {
    const { days, hours } = secondsToDaysAndHours(delay);
    return (
      <>
        <b>{days}</b> {pluralize("day", days)}
        {hours > 0 && (
          <>
            {" "}
            <b>{hours}</b> {pluralize("hour", hours)}
          </>
        )}
        {lastStep && ` exit ${sequence.attributes.name} sequence`}
      </>
    );
  };

  const onOpenModal = () => setOpenModal(true);
  const onCloseModal = useCallback(() => setOpenModal(false), []);

  const canCreate = checkMemberCan({ auth, actions: CREATE_ACTIONS });

  const afterSave = useCallback(
    (res) => {
      if (!res.rule) return;

      const data = { rule: res.rule };
      const updatedSequenceItem = addIdToObjArray(parseInt(Object.keys(res.rule)[0], 10), "rule_ids", sequenceItem);
      data.sequence_item = { [sequenceItem.id]: updatedSequenceItem };
      updateStepsData(data);
    },
    [updateStepsData, sequenceItem]
  );

  return (
    <>
      <RuleModal
        auth={auth}
        online={online}
        blobs={emptyObject}
        canEdit={canCreate}
        openModal={openModal}
        afterSave={afterSave}
        ruleData={emptyObject}
        closeModal={onCloseModal}
        sequenceItem={sequenceItem}
        mutateRule={updateStepsData}
      />
      <div className="rules-block-wrapper">
        <div className="rule-block">
          <div className="rule-block-footer">
            <div className="level">
              <div className="level-left rule-snippet-wrapper">
                <div className="level-item rule-snippet">
                  <span>
                    {isPresent(delay) && (
                      <>
                        If <b>no reply</b> in {getDisplay()}
                      </>
                    )}
                  </span>
                </div>
              </div>
              <div className="level-right">
                <div className="level-item">
                  {canCreate && (
                    <button
                      type="button"
                      onClick={() => {
                        if (canAddRule) onOpenModal();
                      }}
                      className="button is-small is-link upgrade-dropdown"
                    >
                      {rulesCount > 0 || isPresent(delay) ? "Add another rule" : "Add rule"}
                      {!canAddRule && (
                        <div className="upgrade-container">
                          <Image src={icons8BuyUpgradeImage} alt="" />
                          <FeatureUpgradeTrigger1
                            containerClassName="top"
                            featureKey="rules_per_step"
                            productKey="campaigns_and_sequences"
                            title="Upgrade to add more step rules"
                            permissionKey="max_num_of_rules_per_steps"
                            permissionValue={sequenceItem.attributes.rules_count}
                          />
                        </div>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

AddRule.defaultProps = {
  delay: null
};

AddRule.propTypes = {
  delay: PropTypes.number,
  online: PropTypes.bool.isRequired,
  lastStep: PropTypes.bool.isRequired,
  rulesCount: PropTypes.number.isRequired,
  updateStepsData: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired,
  sequenceItem: PropTypes.instanceOf(Object).isRequired
};

export default AddRule;
