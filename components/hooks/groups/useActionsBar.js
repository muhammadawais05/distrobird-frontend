import PropTypes from "prop-types";
import { useCallback } from "react";

import usePeopleActionsBar from "../people/useActionsBar";
import { useGroupsDispatchContext } from "../../contexts/groups";
import { checkMemberCan } from "../../../containers/common/can/member";
import GroupPeopleDeleteButton from "../../../containers/groupPeople/deleteButton";
import { ADD_OR_REMOVE_PEOPLE_FROM_GROUP } from "../../../config/ability/constants";

const REMOVE_ACTIONS = [ADD_OR_REMOVE_PEOPLE_FROM_GROUP];

const useActionsBar = ({
  auth,
  data,
  group,
  online,
  filters,
  onDelete,
  checkedItems,
  getCheckedIds,
  resetCheckboxes,
  selectAllDbItems
}) => {
  const groupsDispatch = useGroupsDispatchContext();

  const {
    renderModals,
    renderAddToDnc,
    renderAddToGroup,
    renderCreateTask,
    renderCreateGroup,
    renderAddToSequence,
    renderAddToBlocklist
  } = usePeopleActionsBar({
    auth,
    data,
    online,
    filters,
    checkedItems,
    getCheckedIds,
    groupsDispatch,
    resource: group,
    resetCheckboxes,
    selectAllDbItems
  });

  const afterDestroyGroupPeople = useCallback(
    (res, ids) => {
      resetCheckboxes();
      onDelete(ids);
      if (res?.group) groupsDispatch({ payload: res, type: "UPDATE" });
    },
    [groupsDispatch, onDelete, resetCheckboxes]
  );

  const canRemove = checkMemberCan({ auth, actions: REMOVE_ACTIONS });

  const renderRemoveFromGroup = useCallback(
    () =>
      canRemove ? (
        <GroupPeopleDeleteButton
          online={online}
          groupId={group?.id}
          getCheckedIds={getCheckedIds}
          removePeople={afterDestroyGroupPeople}
        />
      ) : null,
    [online, canRemove, group?.id, getCheckedIds, afterDestroyGroupPeople]
  );

  const renderActionsBar = useCallback(
    () =>
      group && checkedItems.size > 0 ? (
        <>
          {renderModals()}
          <section className="actions-bar">
            <div className="actions-bar-bg">
              <div className="level">
                <div className="level-left">
                  {renderCreateGroup()}
                  {renderAddToGroup()}
                  {renderAddToSequence()}
                  {renderAddToDnc()}
                  {renderAddToBlocklist()}
                  {renderCreateTask()}
                  {renderRemoveFromGroup()}
                  <div className="level-item selection">
                    <span>{checkedItems.size}</span>&nbsp;{" "}
                    {`of ${group.attributes.group_people_count || "..."} selected`}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : null,
    [
      group,
      renderModals,
      renderAddToDnc,
      renderAddToGroup,
      renderCreateTask,
      renderCreateGroup,
      checkedItems.size,
      renderAddToSequence,
      renderAddToBlocklist,
      renderRemoveFromGroup
    ]
  );
  return { renderActionsBar };
};

useActionsBar.propTypes = {
  online: PropTypes.bool.isRequired,
  data: PropTypes.instanceOf(Object),
  onDelete: PropTypes.func.isRequired,
  group: PropTypes.instanceOf(Object),
  getCheckedIds: PropTypes.func.isRequired,
  selectAllDbItems: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  filters: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default useActionsBar;
