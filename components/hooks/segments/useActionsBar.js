import PropTypes from "prop-types";
import { useCallback } from "react";

import usePeopleActionsBar from "../people/useActionsBar";
import { useGroupsDispatchContext } from "../../contexts/groups";

const useActionsBar = ({
  auth,
  data,
  online,
  filters,
  segment,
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
    resetCheckboxes,
    selectAllDbItems,
    resource: segment
  });

  const renderActionsBar = useCallback(
    () =>
      segment && checkedItems.size > 0 ? (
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
                  <div className="level-item selection">
                    <span>{checkedItems.size}</span>&nbsp; {`of ${segment.attributes.people_count || "..."} selected`}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : null,
    [
      segment,
      renderModals,
      renderAddToDnc,
      renderAddToGroup,
      renderCreateTask,
      renderCreateGroup,
      checkedItems.size,
      renderAddToSequence,
      renderAddToBlocklist
    ]
  );
  return { renderActionsBar };
};

useActionsBar.propTypes = {
  online: PropTypes.bool.isRequired,
  data: PropTypes.instanceOf(Object),
  segment: PropTypes.instanceOf(Object),
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  selectAllDbItems: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  filters: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default useActionsBar;
