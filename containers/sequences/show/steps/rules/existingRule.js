import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useState, useEffect } from "react";

import RuleModal from "./modal";
import getPath from "../../../../../config/url";
import { checkMemberCan } from "../../../../common/can/member";
import { NO_FOCUS_REVALIDATION } from "../../../../../config/swr";
import { useWithSWR } from "../../../../../components/swr/withSWR";
import Dropdown from "../../../../../components/dropdowns/dropdown";
import { destroyRule, showRule } from "../../../../../actions/rules";
import updateStatus from "../../../../../actions/rules/updateStatus";
import updatePrompt from "../../../../../actions/prompt/updatePrompt";
import CheckboxSlider from "../../../../../components/inputs/checkboxSlider";
import { dispatchOtherReplay, removeIdsFromObjArray } from "../../../../../lib/object";
import { EDIT_SEQUENCES, READ_SEQUENCES } from "../../../../../config/ability/constants";

const READ_ACTIONS = [READ_SEQUENCES];
const EDIT_ACTIONS = [EDIT_SEQUENCES];

const ExistingRule = ({
  busy,
  auth,
  rule,
  online,
  setBusy,
  showRule,
  destroyRule,
  updateStatus,
  updatePrompt,
  sequenceItem,
  updateStepsData
}) => {
  const [blobs, setBlobs] = useState();
  const [openModal, setOpenModal] = useState(false);

  const [baseUrl] = useState(() => {
    return getPath("showWorkflowPath", {
      id: rule.id,
      organization_id: auth.organization.id
    }).route;
  });

  const onOpenModal = () => setOpenModal(true);
  const onCloseModal = useCallback(() => setOpenModal(false), []);

  const canRead = checkMemberCan({ auth, actions: READ_ACTIONS });
  const canEdit = checkMemberCan({ auth, actions: EDIT_ACTIONS });

  const onUpdateStatus = useCallback(
    (checked) => {
      if (busy || !online) return undefined;

      setBusy(true);
      const params = { id: rule.id, status: checked ? "active" : "disabled" };
      dispatchOtherReplay(onUpdateStatus, checked);
      return updateStatus(params)
        .then((res) => {
          updateStepsData(res);
          setBusy(false);
        })
        .catch(() => setBusy(false));
    },
    [busy, rule.id, online, setBusy, updateStatus, updateStepsData]
  );

  const onDestroyRuleConfirm = useCallback(() => {
    if (!online || busy) return;

    setBusy(true);
    dispatchOtherReplay(onDestroyRuleConfirm);
    destroyRule(rule.id)
      .then(() => {
        updateStepsData({
          sequence_item: {
            [sequenceItem.id]: removeIdsFromObjArray([parseInt(rule.id, 10)], "rule_ids", sequenceItem)
          }
        });
        updatePrompt({ open: false });
      })
      .finally(() => setBusy(false));
  }, [busy, online, setBusy, rule.id, destroyRule, sequenceItem, updatePrompt, updateStepsData]);

  const onDestroyRule = useCallback(() => {
    updatePrompt({
      open: true,
      confirmText: "Delete",
      headerText: "Remove Rule?",
      callback: onDestroyRuleConfirm,
      message: `Rule will be removed`,
      disableWith: online ? undefined : "Delete"
    });
  }, [onDestroyRuleConfirm, online, updatePrompt]);

  const fetchOn = useCallback(() => {
    if (canRead && openModal && auth.organization?.id) return true;

    throw new Error("cannot view rule");
  }, [auth.organization?.id, canRead, openModal]);

  const { data, mutateData, isValidating } = useWithSWR({
    auth,
    online,
    fetchOn,
    baseUrl,
    fetcher: showRule,
    config: NO_FOCUS_REVALIDATION
  });

  // NOTE: update rule in data store from parent
  useEffect(() => {
    if (data?.rule) updateStepsData({ rule: data.rule });
  }, [data?.rule, updateStepsData]);

  const newRule = data?.rule ? Object.values(data.rule)[0] : undefined;

  const afterSave = useCallback(
    (res) => {
      if (!res?.rule) return;

      mutateData(res);
      updateStepsData({ rule: res.rule });
    },
    [mutateData, updateStepsData]
  );

  useEffect(() => {
    if (newRule?.attributes?.files_data) {
      const ruleBlobs = {};
      newRule.attributes.files_data.forEach((file) => {
        ruleBlobs[file.blob_id] = file;
      });
      setBlobs(ruleBlobs);
    }
  }, [newRule?.attributes?.files_data]);

  return (
    <>
      <RuleModal
        auth={auth}
        blobs={blobs}
        rule={newRule}
        ruleData={data}
        online={online}
        canEdit={canEdit}
        openModal={openModal}
        afterSave={afterSave}
        loading={isValidating}
        mutateRule={mutateData}
        closeModal={onCloseModal}
        sequenceItem={sequenceItem}
        initialRules={newRule?.attributes?.rules}
      />
      <div className="rules-block-wrapper">
        <div className="rule-block">
          <div className="rule-block-footer">
            <div className="level">
              <div className="level-left rule-snippet-wrapper">
                {rule.attributes.exit_sequence_item_id ? null : (
                  <div className="level-item">
                    <div className="toggle-block">
                      {canEdit && (
                        <CheckboxSlider
                          disabled={busy}
                          className="check"
                          checked={rule.attributes.status !== "disabled"}
                          onChange={(e) => onUpdateStatus(e.target.checked)}
                        />
                      )}
                    </div>
                  </div>
                )}
                <div className="level-item rule-snippet">
                  {rule.attributes[rule.attributes.exit_sequence_item_id ? "description" : "name"]}
                </div>
              </div>
              {rule.attributes.exit_sequence_item_id ? null : (
                <div className="level-right">
                  <div className="level-item">
                    <div className="dropdown is-right">
                      <Dropdown
                        Child={() => (
                          <div className="dropdown-content">
                            {canEdit && (
                              <a className="dropdown-item" onClick={onOpenModal}>
                                Edit
                              </a>
                            )}
                            <a className="dropdown-item" onClick={onDestroyRule}>
                              Delete
                            </a>
                          </div>
                        )}
                        Trigger={({ onClick }) => (
                          <button
                            type="button"
                            onClick={onClick}
                            aria-haspopup="true"
                            aria-controls="dropdown-menu3"
                            className="button is-small is-outlined is-link dropdown-trigger"
                          >
                            <span>Actions</span>
                            <span className="icon is-small">
                              <i aria-hidden="true" className="fas fa-angle-down" />
                            </span>
                          </button>
                        )}
                        contentWrapperClassName="dropdown-menu is-opened campaign-step-action"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

ExistingRule.propTypes = {
  busy: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  setBusy: PropTypes.func.isRequired,
  showRule: PropTypes.func.isRequired,
  destroyRule: PropTypes.func.isRequired,
  updateStatus: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  updateStepsData: PropTypes.func.isRequired,
  rule: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  sequenceItem: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  showRule,
  destroyRule,
  updatePrompt,
  updateStatus
})(ExistingRule);
