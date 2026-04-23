import PropTypes from "prop-types";
import { connect, useDispatch } from "react-redux";
import { useState, useCallback, useEffect } from "react";

import DistroModal from "../../../components/modal";
import { getModelName } from "../../../config/modelMap";
import { checkMemberCan } from "../../common/can/member";
import updateStatus from "../../../actions/conversations/updateStatus";
import GroupPeopleCreateModal from "../../groupPeople/addGroupsToPeople";
import CreateSequenceAudienceModal from "../../sequenceAudiences/createModal";
import createGroupPeople from "../../../actions/groupPeople/createGroupPeople";
import { EDIT_GROUPS, EDIT_SEQUENCES } from "../../../config/ability/constants";
import { doNothing, stripValueObject, dispatchOtherReplay } from "../../../lib/object";
import createSequenceAudience from "../../../actions/sequenceAudiences/createSequenceAudience";
import useRemoveConversations from "../../../components/hooks/inbox/conversations/useRemoveConversations";

const editGroupActions = [EDIT_GROUPS];
const sequenceActions = [EDIT_SEQUENCES];

const target = { checked: true, name: "all" };

const ActionsBar = ({
  auth,
  online,
  selectAll,
  filterTags,
  checkedItems,
  getCheckedIds,
  conversations,
  selectedInbox,
  conversationIds,
  handleSelectAll,
  resetCheckboxes,
  removeCheckedIds,
  conversationsParams
}) => {
  const dispatch = useDispatch();

  const canEditGroups = checkMemberCan({ auth, actions: editGroupActions });
  const canEditSequences = checkMemberCan({ auth, actions: sequenceActions });

  const { removeStatusChangedConversations } = useRemoveConversations({ auth, removeCheckedIds });

  const [busy, setBusy] = useState(false);
  const [openGroupModal, setOpenGroupModal] = useState(false);
  const [showAddToSequencesModal, setShowAddToSequencesModal] = useState(false);

  const toggleGroupModal = useCallback(() => setOpenGroupModal((state) => !state), []);

  const toggleShowAddToSequencesModal = useCallback(() => setShowAddToSequencesModal((show) => !show), []);

  useEffect(() => {
    if (!canEditGroups && openGroupModal) setOpenGroupModal(false);
    if (!canEditSequences && showAddToSequencesModal) setShowAddToSequencesModal(false);
  }, [canEditGroups, canEditSequences, openGroupModal, showAddToSequencesModal]);

  const onSelectAll = useCallback(() => {
    handleSelectAll({ target, currentTarget: target, preventDefault: doNothing }, conversationIds);
  }, [conversationIds, handleSelectAll]);

  // NOTE: this hook must come before the resetCheckboxes hook
  useEffect(() => {
    if (selectAll) onSelectAll();
  }, [selectAll, onSelectAll]);

  useEffect(() => {
    resetCheckboxes();
  }, [resetCheckboxes, selectedInbox, filterTags, conversationsParams.order_by, conversationsParams.filter_by]);

  const onAddToGroup = useCallback(
    (data) => {
      dispatchOtherReplay(onAddToGroup, data);
      return dispatch(createGroupPeople(data)).then(() => alert("All done .. use toastr here"));
    },
    [dispatch]
  );

  const isPerson = useCallback(
    (id) => {
      const conversation = conversations[id];
      return (
        conversation &&
        conversation.attributes.contactable_id &&
        getModelName(conversation.attributes.contactable_type) === "person"
      );
    },
    [conversations]
  );

  const handleAddToGroup = useCallback(
    (values) => {
      if (online) {
        const obj = stripValueObject(values);
        obj.people_ids = [];

        getCheckedIds().forEach((id) => {
          if (isPerson(id)) obj.people_ids.push(conversations[id].attributes.contactable_id);
        });
        if (obj.people_ids.length) return onAddToGroup(obj);
      }

      return undefined;
    },
    [conversations, getCheckedIds, isPerson, onAddToGroup, online]
  );

  const onAddToSequences = useCallback(
    (values) => {
      if (online) {
        const obj = { people_ids: [] };

        getCheckedIds().forEach((id) => {
          if (isPerson(id)) obj.people_ids.push(conversations[id].attributes.contactable_id);
        });

        if (obj.people_ids.length) {
          dispatchOtherReplay(onAddToSequences, values);
          obj.sequence_id = values.sequence_id.value;
          return dispatch(createSequenceAudience(obj)).then(toggleShowAddToSequencesModal).catch();
        }
      }

      return undefined;
    },
    [online, getCheckedIds, isPerson, conversations, dispatch, toggleShowAddToSequencesModal]
  );

  if (checkedItems.size === 0) return undefined;

  const renderGroupPeopleCreateModal = () => {
    return (
      <DistroModal open={openGroupModal} closeModal={toggleGroupModal}>
        <GroupPeopleCreateModal
          auth={auth}
          online={online}
          onSubmit={handleAddToGroup}
          onCloseModal={toggleGroupModal}
        />
      </DistroModal>
    );
  };

  const renderAddToSequencesModal = () => {
    return (
      <DistroModal open={showAddToSequencesModal} closeModal={toggleShowAddToSequencesModal}>
        <CreateSequenceAudienceModal
          auth={auth}
          online={online}
          onSubmit={onAddToSequences}
          onCloseModal={toggleShowAddToSequencesModal}
        />
      </DistroModal>
    );
  };

  const onArchive = (data) => {
    setBusy(true);
    dispatchOtherReplay(onArchive, data);
    dispatch(updateStatus(data))
      .then((res) => {
        removeStatusChangedConversations({ payload: res, removeSelected: true });
        resetCheckboxes();
        alert("All done .. use toastr here");
      })
      .catch()
      .finally(() => setBusy(false));
  };

  return (
    <section className="actions-bar">
      <div className="level">
        <div className="level-left">
          {conversationsParams.filter_by !== "archived" && (
            <div className="level-item">
              <button
                type="button"
                disabled={busy}
                className="button is-link"
                onClick={() => {
                  if (online) onArchive({ status: "archived", ids: getCheckedIds() });
                }}
              >
                Archive
              </button>
              fetcher
            </div>
          )}
          <div className="level-item">
            <button
              type="button"
              disabled={busy}
              className="button is-outlined"
              onClick={selectAll ? resetCheckboxes : onSelectAll}
            >
              {selectAll ? "Deselect all" : "Select all"}
            </button>
          </div>

          {canEditSequences && (
            <div className="level-item">
              <button
                type="button"
                disabled={busy}
                className="button is-outlined"
                onClick={toggleShowAddToSequencesModal}
              >
                Add to sequence
              </button>
              {renderAddToSequencesModal()}
            </div>
          )}

          {canEditGroups && (
            <div className="level-item">
              <button type="button" disabled={busy} onClick={toggleGroupModal} className="button is-outlined">
                Add to group
              </button>
              {renderGroupPeopleCreateModal()}
            </div>
          )}
          <div className="level-item selection">
            {
              // TODO confirm if this is total conversations or just those loaded in frontend
            }
            {checkedItems.size} of {conversationIds.length} selected
          </div>
        </div>
      </div>
    </section>
  );
};

ActionsBar.defaultProps = {
  selectedInbox: undefined
};

ActionsBar.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  selectedInbox: PropTypes.instanceOf(Object),
  removeCheckedIds: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  filterTags: PropTypes.instanceOf(Object).isRequired,
  conversations: PropTypes.instanceOf(Object).isRequired,
  conversationIds: PropTypes.instanceOf(Array).isRequired,
  conversationsParams: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ inboxes: { selectedInbox }, conversations: { filterTags } }) => {
  return { selectedInbox, filterTags };
};

export default connect(mapStateToProps)(ActionsBar);
