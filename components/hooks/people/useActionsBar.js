import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useMemo, useState, useEffect, useCallback } from "react";

import DistroModal from "../../modal";
import {
  USE_DNC,
  CREATE_DNCS,
  USE_BLOCKLIST,
  CREATE_GROUPS,
  EDIT_SEQUENCES,
  ADD_OR_REMOVE_PEOPLE_FROM_GROUP
} from "../../../config/ability/constants";
import createDnc from "../../../actions/dncs/createDnc";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import { orgVocab } from "../../../lib/resourceUtil/organization";
import generalNotification from "../../../lib/notifications/general";
import GroupCreateModal from "../../../containers/groups/createModal";
import { checkMemberCan } from "../../../containers/common/can/member";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import { dispatchOtherReplay, stripValueObject } from "../../../lib/object";
import AddToGroups from "../../../containers/groupPeople/addGroupsToPeople";
import createGroupPeople from "../../../actions/groupPeople/createGroupPeople";
import TaskCreateModal from "../../../containers/tasks/list/modals/createModal";
import CreateSequenceAudienceModal from "../../../containers/sequenceAudiences/createModal";
import createSequenceAudience from "../../../actions/sequenceAudiences/createSequenceAudience";

const dncActions = [CREATE_DNCS];
const dncLicenseActions = [USE_DNC];
const sequenceActions = [EDIT_SEQUENCES];
const groupCreateActions = [CREATE_GROUPS];
const blockListLicenseActions = [USE_BLOCKLIST];
const groupAddActions = [ADD_OR_REMOVE_PEOPLE_FROM_GROUP];

const defaultGetPersonId = (id) => id;

const useActionsBar = ({
  auth,
  data,
  online,
  filters,
  resource,
  checkedItems,
  getCheckedIds,
  groupsDispatch,
  resetCheckboxes,
  selectAllDbItems,
  organizationStat,
  getPersonId = defaultGetPersonId
}) => {
  const dispatch = useDispatch();

  const vocabulary = useMemo(() => orgVocab(auth).contacts, [auth]);

  const getPersonIds = useCallback(() => getCheckedIds().map(getPersonId), [getCheckedIds, getPersonId]);

  const [showCreateTaskModal, setShowCreateTaskModal] = useState(false);
  const [showCreateGroupModal, setShowCreateGroupModal] = useState(false);
  const [showAddToGroupsModal, setShowAddToGroupsModal] = useState(false);
  const [showAddToSequencesModal, setShowAddToSequencesModal] = useState(false);

  const licensedToUseBlocklist = checkMemberCan({
    auth,
    actions: blockListLicenseActions
  });
  const canCreateDnc = checkMemberCan({ auth, actions: dncActions });
  const canAddToGroup = checkMemberCan({ auth, actions: groupAddActions });
  const canEditSequences = checkMemberCan({ auth, actions: sequenceActions });
  const canCreateGroup = checkMemberCan({ auth, actions: groupCreateActions });
  const licensedToUseDnc = checkMemberCan({ auth, actions: dncLicenseActions });

  useEffect(() => {
    setShowCreateTaskModal(false);
    setShowCreateGroupModal(false);
    setShowCreateTaskModal(false);
    setShowAddToSequencesModal(false);
  }, [resource?.id]);

  useEffect(() => {
    if (!canAddToGroup && showAddToGroupsModal) setShowAddToGroupsModal(false);
  }, [canAddToGroup, showAddToGroupsModal]);

  useEffect(() => {
    if (!canCreateGroup && showCreateGroupModal) setShowCreateGroupModal(false);
  }, [canCreateGroup, showCreateGroupModal]);

  useEffect(() => {
    if (!canEditSequences && showAddToSequencesModal) setShowAddToSequencesModal(false);
  }, [canEditSequences, showAddToSequencesModal]);

  const closePrompt = useCallback(() => {
    dispatch(updatePrompt({ open: false }));
  }, [dispatch]);

  const toggleShowAddToSequencesModal = useCallback(() => {
    setShowAddToSequencesModal((show) => !show);
  }, []);

  const toggleShowCreateGroupModal = useCallback(() => {
    setShowCreateGroupModal((show) => !show);
  }, []);

  const toggleShowCreateTaskModal = useCallback(() => {
    setShowCreateTaskModal((show) => !show);
  }, []);

  const toggleShowAddToGroupsModal = useCallback(() => {
    setShowAddToGroupsModal((show) => !show);
  }, []);

  const onAddToGroups = useCallback(
    (values) => {
      if (!online) return undefined;

      const obj = stripValueObject(values);
      obj.people_ids = getPersonIds();
      dispatchOtherReplay(onAddToGroups, values);

      return dispatch(createGroupPeople(obj))
        .then((res) => {
          groupsDispatch?.({ payload: res, type: "UPDATE" });
          toggleShowAddToGroupsModal();
        })
        .catch();
    },
    [dispatch, getPersonIds, groupsDispatch, online, toggleShowAddToGroupsModal]
  );

  const onAddToSequences = useCallback(
    (values) => {
      if (!online) return undefined;

      const obj = { sequence_id: values.sequence_id.value };
      obj.people_ids = getPersonIds();
      dispatchOtherReplay(onAddToSequences, values);

      return dispatch(createSequenceAudience(obj)).then(toggleShowAddToSequencesModal).catch();
    },
    [online, getPersonIds, dispatch, toggleShowAddToSequencesModal]
  );

  const onAddToDncs = useCallback(
    (type) => {
      if (!online) return undefined;

      dispatchOtherReplay(onAddToDncs);

      const blockables = [];
      getPersonIds().forEach((personId) => {
        data.person[personId].attributes.default_channel_ids.forEach((channelId) => {
          blockables.push(data.channel[channelId].attributes.channel);
        });
      });

      return dispatch(createDnc({ type, blockables }))
        .then(() => {
          closePrompt();
          resetCheckboxes();
          dispatch(
            openToastr(
              generalNotification({
                resource: "dnc",
                notificationText: `Contact successfully added to ${type == "for_dnc" ? "dnc" : "blocklist"}`
              })
            )
          );
        })
        .catch();
    },
    [online, getPersonIds, dispatch, resetCheckboxes, closePrompt, data?.person, data?.channel]
  );

  const triggerAddToDncs = useCallback(() => {
    dispatch(
      updatePrompt({
        open: true,
        confirmText: "Add to Dnc",
        callback: () => onAddToDncs("for_dnc"),
        disableWith: online ? undefined : "Add to Dnc",
        headerText: `Add ${vocabulary.toLowerCase()} to Dnc`,
        message: `Add selected ${vocabulary.toLowerCase()} to Dnc?`
      })
    );
  }, [dispatch, online, vocabulary, onAddToDncs]);

  const triggerBlockContacts = useCallback(() => {
    dispatch(
      updatePrompt({
        open: true,
        confirmText: "Block",
        disableWith: online ? undefined : "Block",
        callback: () => onAddToDncs("for_blocklist"),
        headerText: `Block ${vocabulary.toLowerCase()}`,
        message: `Block selected ${vocabulary.toLowerCase()}?`
      })
    );
  }, [dispatch, onAddToDncs, online, vocabulary]);

  const afterCreateGroup = useCallback(
    (res) => {
      groupsDispatch?.({ payload: res, type: "ADD" });
    },
    [groupsDispatch]
  );

  const renderGroupCreateModal = useCallback(() => {
    return (
      <DistroModal
        open={showCreateGroupModal}
        closeModal={toggleShowCreateGroupModal}
        modalClass="create-group-modal relay-modal"
      >
        <GroupCreateModal
          auth={auth}
          online={online}
          resourceId={resource?.id}
          filters={filters.filters}
          getCheckedIds={getPersonIds}
          resourceType={resource?.type}
          afterCreateGroup={afterCreateGroup}
          selectAllDbItems={selectAllDbItems}
          closeGroupCreateModal={toggleShowCreateGroupModal}
        />
      </DistroModal>
    );
  }, [
    auth,
    online,
    resource,
    getPersonIds,
    filters.filters,
    selectAllDbItems,
    afterCreateGroup,
    showCreateGroupModal,
    toggleShowCreateGroupModal
  ]);

  const renderAddToGroupsModal = useCallback(() => {
    return (
      <DistroModal open={showAddToGroupsModal} closeModal={toggleShowAddToGroupsModal}>
        <AddToGroups auth={auth} online={online} onSubmit={onAddToGroups} onCloseModal={toggleShowAddToGroupsModal} />
      </DistroModal>
    );
  }, [auth, online, onAddToGroups, showAddToGroupsModal, toggleShowAddToGroupsModal]);

  const renderAddToSequencesModal = useCallback(() => {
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
  }, [auth, online, onAddToSequences, showAddToSequencesModal, toggleShowAddToSequencesModal]);

  const renderCreateTaskModal = useCallback(() => {
    const peopleIds = {};
    if (showCreateTaskModal) {
      getPersonIds().forEach((personId) => {
        const person = data.person[personId];
        const channel = data.channel[person.attributes.default_channel_ids[0]];
        const clearbitData = data.clearbit_data?.[person.attributes.clearbit_data_id];
        peopleIds[person.id] = {
          person_id: person.id,
          value: channel.attributes.id,
          name: person.attributes.full_name,
          channel: channel.attributes.channel,
          colorCode: person.attributes.color_code,
          initial: person.attributes.full_name?.[0],
          imageUrl: clearbitData?.attributes?.email_data?.avatar,
          label: `${person.attributes.full_name} ${channel.attributes.channel}`.trim()
        };
      });
    }
    return (
      <DistroModal
        open={showCreateTaskModal}
        closeModal={toggleShowCreateTaskModal}
        modalClass="create-task-modal relay-modal"
      >
        <TaskCreateModal
          auth={auth}
          online={online}
          createOrDuplicate="create"
          afterCreate={toggleShowCreateTaskModal}
          onCloseModal={toggleShowCreateTaskModal}
          taskFormDefaultData={{ people_ids: Object.values(peopleIds) }}
        />
      </DistroModal>
    );
  }, [data, auth, online, getPersonIds, showCreateTaskModal, toggleShowCreateTaskModal]);

  const renderModals = useCallback(
    () => (
      <>
        {renderCreateTaskModal()}
        {renderAddToGroupsModal()}
        {renderGroupCreateModal()}
        {renderAddToSequencesModal()}
      </>
    ),
    [renderAddToGroupsModal, renderAddToSequencesModal, renderCreateTaskModal, renderGroupCreateModal]
  );

  const renderCreateGroup = useCallback(
    () =>
      canCreateGroup && (
        <div className="level-item">
          <button type="button" onClick={toggleShowCreateGroupModal} className="button is-dark is-rounded">
            Create group
          </button>
        </div>
      ),
    [canCreateGroup, toggleShowCreateGroupModal]
  );

  const renderAddToGroup = useCallback(
    () =>
      canAddToGroup && (
        <div className="level-item">
          <button type="button" onClick={toggleShowAddToGroupsModal} className="button is-outlined is-rounded">
            Add to group
          </button>
        </div>
      ),
    [canAddToGroup, toggleShowAddToGroupsModal]
  );

  const renderAddToSequence = useCallback(
    () =>
      canEditSequences && (
        <div className="level-item">
          <button type="button" onClick={toggleShowAddToSequencesModal} className="button is-outlined is-rounded">
            Add to sequence
          </button>
        </div>
      ),
    [canEditSequences, toggleShowAddToSequencesModal]
  );

  const renderAddToDnc = useCallback(
    () =>
      canCreateDnc &&
      licensedToUseDnc && (
        <div className="level-item">
          <button type="button" onClick={triggerAddToDncs} className="button is-outlined is-rounded">
            Add to DNC
          </button>
        </div>
      ),
    [canCreateDnc, licensedToUseDnc, triggerAddToDncs]
  );

  const renderAddToBlocklist = useCallback(
    () =>
      canCreateDnc &&
      licensedToUseBlocklist && (
        <div className="level-item">
          <button type="button" onClick={triggerBlockContacts} className="button is-outlined is-rounded">
            Block
          </button>
        </div>
      ),
    [canCreateDnc, licensedToUseBlocklist, triggerBlockContacts]
  );

  const renderCreateTask = useCallback(
    () => (
      <div className="level-item">
        <button type="button" onClick={toggleShowCreateTaskModal} className="button is-outlined is-rounded">
          Create task
        </button>
      </div>
    ),
    [toggleShowCreateTaskModal]
  );

  const renderActionsBar = useCallback(
    () =>
      checkedItems.size > 0 ? (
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
                    <span>{checkedItems.size}</span>&nbsp; {`of ${organizationStat.people_count || "..."} selected`}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : null,
    [
      renderModals,
      renderAddToDnc,
      renderAddToGroup,
      renderCreateTask,
      organizationStat,
      checkedItems.size,
      renderCreateGroup,
      renderAddToSequence,
      renderAddToBlocklist
    ]
  );

  return {
    renderModals,
    renderAddToDnc,
    groupsDispatch,
    renderAddToGroup,
    renderCreateTask,
    renderActionsBar,
    renderCreateGroup,
    renderAddToBlocklist,
    renderAddToSequence,
    renderCreateTaskModal,
    renderAddToGroupsModal,
    renderGroupCreateModal,
    renderAddToSequencesModal
  };
};

useActionsBar.propTypes = {
  getPersonId: PropTypes.func,
  online: PropTypes.bool.isRequired,
  data: PropTypes.instanceOf(Object),
  resource: PropTypes.instanceOf(Object),
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  selectAllDbItems: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object),
  filters: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default useActionsBar;
