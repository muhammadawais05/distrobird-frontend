import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";

import {
  DELETE_NUMBERS,
  ASSIGN_OR_UNASSIGN_NUMBERABLES,
  ADD_OR_REMOVE_NUMBERS_FROM_GROUP
} from "../../config/ability/constants";
import MemberCan from "../common/can/member";
import DistroModal from "../../components/modal";
import ChangeGroupModal from "./changeGroupModal";
import ChangeAssignableModal from "./changeAssignableModal";
import updatePrompt from "../../actions/prompt/updatePrompt";
import updateNumbers from "../../actions/numbers/updateNumbers";
import destroyNumbers from "../../actions/numbers/destroyNumbers";

const DELETE_ACTIONS = [DELETE_NUMBERS];
const REASSIGN_ACTIONS = [ASSIGN_OR_UNASSIGN_NUMBERABLES];
const ADD_TO_GROUP_ACTIONS = [ADD_OR_REMOVE_NUMBERS_FROM_GROUP];

const ActionsBar = ({
  auth,
  teams,
  online,
  members,
  numbers,
  updatePrompt,
  numberGroups,
  resourceType,
  checkedItems,
  getCheckedIds,
  updateNumbers,
  destroyNumbers,
  resetCheckboxes,
  organizationStat,
  updateNumbersState,
  removeNumbersFromGroup
}) => {
  const [openAssignableUpdateModal, setOpenAssignableModal] = useState(false);
  const [openNumberGroupUpdateModal, setOpenNumberGroupUpdateModal] = useState(false);

  const onAssignableUpdateClick = useCallback(
    () => setOpenAssignableModal(!openAssignableUpdateModal),
    [openAssignableUpdateModal]
  );

  const onNumberGroupUpdateClick = useCallback(
    () => setOpenNumberGroupUpdateModal(!openNumberGroupUpdateModal),
    [openNumberGroupUpdateModal]
  );

  const onReleaseConfirm = useCallback(() => {
    if (!online) return;

    destroyNumbers({ ids: getCheckedIds() })
      .then((response) => {
        updateNumbersState(response);
        updatePrompt({ open: false });
        resetCheckboxes();
      })
      .catch((err) => {
        console.log("err deleting teams", err);
      });
  }, [online, updatePrompt, getCheckedIds, destroyNumbers, resetCheckboxes, updateNumbersState]);

  const onRemoveGroupConfirm = useCallback(() => {
    if (!online) return;

    const ids = getCheckedIds();
    updateNumbers({ ids, type: "for_remove_group" })
      .then((response) => {
        if (resourceType === "number_group") {
          removeNumbersFromGroup(ids);
        } else {
          updateNumbersState(response);
        }
        updatePrompt({ open: false });
        resetCheckboxes();
      })
      .catch((err) => {
        console.log("err deleting teams", err);
      });
  }, [
    online,
    updatePrompt,
    resourceType,
    getCheckedIds,
    updateNumbers,
    resetCheckboxes,
    updateNumbersState,
    removeNumbersFromGroup
  ]);

  const handleReleaseClick = useCallback(() => {
    const str = pluralize("number", checkedItems.size);
    updatePrompt({
      open: true,
      callback: onReleaseConfirm,
      headerText: `Cancel ${str}`,
      disableWith: online ? undefined : "Yes",
      message: `Are you sure you want to cancel the ${str}? `
    });
  }, [checkedItems.size, onReleaseConfirm, online, updatePrompt]);

  const handleRemoveGroupClick = useCallback(() => {
    updatePrompt({
      open: true,
      headerText: "Remove group(s)",
      callback: onRemoveGroupConfirm,
      disableWith: online ? undefined : "Yes",
      message:
        '<div className="unlink-template-notification adjusted"><div className="unlink-msg-wrapper"><p>Removing numbers from this group will reassign the numbers to the General team</p></div></div>Are you sure you want to remove the group(s)?'
    });
  }, [onRemoveGroupConfirm, online, updatePrompt]);

  return checkedItems.size > 0 ? (
    <section className="actions-bar">
      <div className="actions-bar-bg">
        <div className="level">
          <div className="level-left">
            <MemberCan auth={auth} actions={ADD_TO_GROUP_ACTIONS}>
              {(allowed) =>
                allowed && (
                  <div className="level-item">
                    <button
                      type="button"
                      disabled={!checkedItems.size}
                      onClick={onNumberGroupUpdateClick}
                      className="button is-link is-rounded"
                    >
                      Add to group
                    </button>
                  </div>
                )
              }
            </MemberCan>
            <div className="level-item">
              <button
                type="button"
                disabled={!checkedItems.size}
                onClick={handleRemoveGroupClick}
                className="button is-outlined is-rounded"
              >
                Remove from group
              </button>
            </div>
            <MemberCan auth={auth} actions={REASSIGN_ACTIONS}>
              {(allowed) =>
                allowed && (
                  <div className="level-item">
                    <button
                      type="button"
                      disabled={!checkedItems.size}
                      onClick={onAssignableUpdateClick}
                      className="button is-outlined is-rounded"
                    >
                      {`Reassign ${pluralize("number", checkedItems.size)}`}
                    </button>
                  </div>
                )
              }
            </MemberCan>
            <MemberCan auth={auth} actions={DELETE_ACTIONS}>
              {(allowed) =>
                allowed && (
                  <div className="level-item">
                    <button
                      type="button"
                      onClick={handleReleaseClick}
                      disabled={!checkedItems.size}
                      className="button is-outlined is-rounded"
                    >
                      {`Release ${pluralize("number", checkedItems.size)}`}
                    </button>
                  </div>
                )
              }
            </MemberCan>
            <div className="level-item selection">
              <span>{checkedItems.size}</span>&nbsp; of {organizationStat.numbers_count} selected
            </div>
            <DistroModal
              open={openNumberGroupUpdateModal}
              closeModal={onNumberGroupUpdateClick}
              modalClass="assign-number-modal relay-modal"
            >
              <ChangeGroupModal
                auth={auth}
                online={online}
                numbers={numbers}
                resourceType={resourceType}
                numberGroups={numberGroups}
                getCheckedIds={getCheckedIds}
                resetCheckboxes={resetCheckboxes}
                updateNumbersState={updateNumbersState}
                onCloseModal={onNumberGroupUpdateClick}
                removeNumbersFromGroup={removeNumbersFromGroup}
              />
            </DistroModal>
            <DistroModal
              open={openAssignableUpdateModal}
              closeModal={onAssignableUpdateClick}
              modalClass="assign-number-modal relay-modal"
            >
              <ChangeAssignableModal
                auth={auth}
                teams={teams}
                online={online}
                members={members}
                numbers={numbers}
                resourceType={resourceType}
                getCheckedIds={getCheckedIds}
                resetCheckboxes={resetCheckboxes}
                onCloseModal={onAssignableUpdateClick}
                updateNumbersState={updateNumbersState}
                removeNumbersFromGroup={removeNumbersFromGroup}
              />
            </DistroModal>
          </div>
        </div>
      </div>
    </section>
  ) : null;
};

ActionsBar.defaultProps = {
  teams: undefined,
  members: undefined,
  numbers: undefined,
  numberGroups: undefined,
  updateNumbersState: undefined,
  removeNumbersFromGroup: undefined
};

ActionsBar.propTypes = {
  online: PropTypes.bool.isRequired,
  updateNumbersState: PropTypes.func,
  teams: PropTypes.instanceOf(Object),
  numbers: PropTypes.instanceOf(Object),
  members: PropTypes.instanceOf(Object),
  removeNumbersFromGroup: PropTypes.func,
  updatePrompt: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  updateNumbers: PropTypes.func.isRequired,
  resourceType: PropTypes.string.isRequired,
  destroyNumbers: PropTypes.func.isRequired,
  numberGroups: PropTypes.instanceOf(Object),
  resetCheckboxes: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updateNumbers, updatePrompt, destroyNumbers })(ActionsBar);
