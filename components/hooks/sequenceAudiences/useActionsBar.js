import pluralize from "pluralize";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useMemo, useCallback } from "react";

import usePeopleActionsBar from "../people/useActionsBar";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import { orgVocab } from "../../../lib/resourceUtil/organization";
import exitSequenceAudiences from "../../../actions/sequenceAudiences/exitSequenceAudiences";

const useActionsBar = ({
  id,
  auth,
  data,
  onAdd,
  online,
  filters,
  sequence,
  checkedItems,
  canAddPeople,
  getCheckedIds,
  resetCheckboxes,
  selectAllDbItems
}) => {
  const dispatch = useDispatch();

  const vocabulary = useMemo(() => orgVocab(auth).contacts, [auth]);

  const getPersonId = useCallback(
    (personId) => {
      return data.sequence_audience[personId].attributes.person_id;
    },
    [data]
  );

  const {
    renderAddToDnc,
    renderAddToGroup,
    renderCreateTask,
    renderCreateGroup,
    renderAddToBlocklist,
    renderCreateTaskModal,
    renderAddToGroupsModal,
    renderGroupCreateModal
  } = usePeopleActionsBar({
    auth,
    data,
    online,
    filters,
    getPersonId,
    checkedItems,
    getCheckedIds,
    resetCheckboxes,
    selectAllDbItems,
    resource: sequence
  });

  const onExitFromSequence = useCallback(() => {
    if (!online) return undefined;

    return dispatch(exitSequenceAudiences({ sequence_id: id, sequence_audience_ids: getCheckedIds() })).then((res) => {
      onAdd(res);
      resetCheckboxes();
      dispatch(updatePrompt({ open: false }));
    });
  }, [dispatch, getCheckedIds, id, onAdd, online, resetCheckboxes]);

  const triggerExitFromSequence = useCallback(() => {
    dispatch(
      updatePrompt({
        open: true,
        confirmText: "Yes",
        callback: onExitFromSequence,
        headerText: "Exit from sequence",
        disableWith: online ? undefined : "Yes",
        message: `Exit selected ${pluralize(vocabulary.toLowerCase(), 2)} from ${sequence.attributes.name} sequence?`
      })
    );
  }, [dispatch, onExitFromSequence, online, sequence?.attributes.name, vocabulary]);

  const renderExitFromSequence = useCallback(
    () => (
      <>
        {canAddPeople && (
          <div className="level-item">
            <button type="button" onClick={triggerExitFromSequence} className="button is-outlined is-rounded">
              Exit sequence
            </button>
          </div>
        )}
      </>
    ),
    [canAddPeople, triggerExitFromSequence]
  );

  const renderActionsBar = useCallback(
    () =>
      sequence && checkedItems.size > 0 ? (
        <>
          {renderCreateTaskModal()}
          {renderAddToGroupsModal()}
          {renderGroupCreateModal()}
          <section className="actions-bar">
            <div className="actions-bar-bg">
              <div className="level">
                <div className="level-left">
                  {renderCreateGroup()}
                  {renderAddToGroup()}
                  {renderAddToDnc()}
                  {renderAddToBlocklist()}
                  {renderCreateTask()}
                  {renderExitFromSequence()}
                  <div className="level-item selection">
                    <span>{checkedItems.size}</span>&nbsp;{" "}
                    {`of ${sequence.attributes.audiences_count || "..."} selected`}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : null,
    [
      sequence,
      renderAddToDnc,
      renderAddToGroup,
      renderCreateTask,
      renderCreateGroup,
      checkedItems.size,
      renderAddToBlocklist,
      renderCreateTaskModal,
      renderAddToGroupsModal,
      renderGroupCreateModal,
      renderExitFromSequence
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
