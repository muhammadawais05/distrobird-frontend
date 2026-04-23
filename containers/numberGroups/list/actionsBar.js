import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useState } from "react";

import BulkAssignModal from "./bulkAssignModal";
import {
  DELETE_NUMBERS,
  DELETE_NUMBER_GROUPS,
  ASSIGN_OR_UNASSIGN_NUMBERABLES
} from "../../../config/ability/constants";
import BulkReleaseModal from "./bulkReleaseModal";
import MemberCan from "../../common/can/member";
import DistroModal from "../../../components/modal";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import destroyNumberGroups from "../../../actions/numberGroups/destroyNumberGroups";
import updateOrganizationStat from "../../../actions/reports/organizationStats/updateOrganizationStat";

const DELETE_NUMBERS_ACTIONS = [DELETE_NUMBERS];
const REASSIGN_ACTIONS = [ASSIGN_OR_UNASSIGN_NUMBERABLES];
const DELETE_NUMBERGROUPS_ACTIONS = [DELETE_NUMBER_GROUPS];

const ActionsBar = ({
  auth,
  online,
  indexData,
  updatePrompt,
  checkedItems,
  getCheckedIds,
  resetCheckboxes,
  organizationStat,
  removeNumberGroups,
  destroyNumberGroups,
  updateOrganizationStat,
  updateNumberGroupsState
}) => {
  const [openBulkAssignModal, setOpenBulkAssignModal] = useState(false);

  const handleBulkAssignClick = useCallback(() => setOpenBulkAssignModal(true), []);
  const onCloseBulkAssignModal = useCallback(() => setOpenBulkAssignModal(false), []);

  const onBulkDeleteConfirm = useCallback(() => {
    if (!online) return;

    const ids = getCheckedIds();
    destroyNumberGroups({ ids })
      .then((response) => {
        updateOrganizationStat(response.data.data.attributes);
        removeNumberGroups(ids);
        resetCheckboxes();
        updatePrompt({ open: false });
      })
      .catch((err) => {
        console.log("err deleting teams", err);
      });
  }, [
    online,
    updatePrompt,
    getCheckedIds,
    resetCheckboxes,
    removeNumberGroups,
    destroyNumberGroups,
    updateOrganizationStat
  ]);

  const handleBulkDeleteClick = useCallback(() => {
    const suffix = checkedItems.size === 1 ? "" : "s";
    updatePrompt({
      open: true,
      callback: onBulkDeleteConfirm,
      disableWith: online ? undefined : "Yes",
      headerText: `Delete number group${suffix}`,
      message: `Are you sure you want to delete the number group${suffix}? All numbers will be reassigned to the General team.`
    });
  }, [checkedItems.size, onBulkDeleteConfirm, online, updatePrompt]);

  return (
    <>
      <DistroModal
        open={openBulkAssignModal}
        closeModal={onCloseBulkAssignModal}
        modalClass="assign-number-modal relay-modal"
      >
        <BulkAssignModal
          auth={auth}
          online={online}
          teams={indexData.team}
          members={indexData.member}
          getCheckedIds={getCheckedIds}
          onClose={onCloseBulkAssignModal}
          numberGroups={indexData.number_group}
          updateNumberGroupsState={updateNumberGroupsState}
        />
      </DistroModal>

      {checkedItems.size ? (
        <section className="actions-bar">
          <div className="actions-bar-bg">
            <div className="level">
              <div className="level-left">
                <MemberCan auth={auth} actions={REASSIGN_ACTIONS}>
                  {(allowed) =>
                    allowed && (
                      <div className="level-item">
                        <button
                          type="button"
                          className="button is-link"
                          disabled={!checkedItems.size}
                          onClick={handleBulkAssignClick}
                        >
                          Reassign Group{checkedItems.size > 1 ? "s" : ""}
                        </button>
                      </div>
                    )
                  }
                </MemberCan>
                <MemberCan auth={auth} actions={DELETE_NUMBERGROUPS_ACTIONS}>
                  {(allowed) =>
                    allowed && (
                      <div className="level-item">
                        <button
                          type="button"
                          disabled={!checkedItems.size}
                          onClick={handleBulkDeleteClick}
                          className="button is-outlined is-rounded"
                        >
                          Delete
                        </button>
                      </div>
                    )
                  }
                </MemberCan>
                <MemberCan auth={auth} actions={DELETE_NUMBERS_ACTIONS}>
                  {(allowed) =>
                    allowed && (
                      <BulkReleaseModal
                        online={online}
                        disabled={!checkedItems.size}
                        getCheckedIds={getCheckedIds}
                        updateNumberGroupsState={updateNumberGroupsState}
                      />
                    )
                  }
                </MemberCan>
                <div className="level-item selection">
                  <span>{checkedItems.size}</span>&nbsp; of {organizationStat.number_groups_count} selected
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
};

ActionsBar.defaultProps = {
  removeNumberGroups: undefined,
  updateNumberGroupsState: undefined
};

ActionsBar.propTypes = {
  online: PropTypes.bool.isRequired,
  removeNumberGroups: PropTypes.func,
  updatePrompt: PropTypes.func.isRequired,
  updateNumberGroupsState: PropTypes.func,
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  destroyNumberGroups: PropTypes.func.isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  indexData: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updatePrompt, destroyNumberGroups, updateOrganizationStat })(ActionsBar);
