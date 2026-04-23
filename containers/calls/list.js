import PropTypes from "prop-types";
import { connect } from "react-redux";
import { compose } from "@reduxjs/toolkit";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import {
  statsHeight,
  headerHeight,
  tableRowHeight,
  filterBaseHeight,
  stripValueObject,
  dispatchOtherReplay
} from "../../lib/object";
import Reports from "./reports";
import CallsHeader from "./header";
import getPath from "../../config/url";
import CallDetails from "./callDetails";
import InboundCallsFilter from "./filter";
import CallsActionsBar from "./actionsBar";
import EmptyState from "../../components/empty";
import DistroModal from "../../components/modal";
import withCheckboxes from "../hocs/withCheckboxes";
import createDnc from "../../actions/dncs/createDnc";
import AddToGroups from "../groupPeople/addGroupsToPeople";
import updatePrompt from "../../actions/prompt/updatePrompt";
import TaskCreateModal from "../tasks/list/modals/createModal";
import useWithSwrPages from "../../components/swr/withSwrPages";
import LocalSlideOut from "../../components/slideOut/localSlideOut";
import getConferences from "../../actions/conferences/getConferences";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import CreateSequenceAudienceModal from "../sequenceAudiences/createModal";
import createGroupPeople from "../../actions/groupPeople/createGroupPeople";
import usePersonSlideout from "../../components/hooks/people/usePersonSlideout";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";
import createSequenceAudience from "../../actions/sequenceAudiences/createSequenceAudience";

const EXTRA_CLASSES = ["profile-details"];

const CallsList = ({
  auth,
  online,
  direction,
  createDnc,
  selectAll,
  updatePrompt,
  checkedItems,
  getCheckedIds,
  getConferences,
  renderTableRow,
  handleSelectAll,
  renderTableHeader,
  createGroupPeople,
  handleCheckBoxChange,
  createSequenceAudience
}) => {
  const onRefreshStats = useRef();
  const selectedPersonId = useRef();
  const infiniteLoaderRef = useRef();
  const selectedConferenceId = useRef();

  const [reportsData, setReportsData] = useState();
  const [params, setParams] = useState({ direction });
  const [showSlideout, setShowSlideout] = useState(false);
  const [refreshingReports, setRefreshingReports] = useState(false);
  const [showPersonSlideout, setShowPersonSlideout] = useState(false);
  const [showCreateTaskModal, setShowCreateTaskModal] = useState(false);
  const [showAddToGroupsModal, setShowAddToGroupsModal] = useState(false);
  const [showAddToSequencesModal, setShowAddToSequencesModal] = useState(false);

  const closePrompt = useCallback(() => {
    updatePrompt({ open: false });
  }, [updatePrompt]);

  const toggleShowAddToSequencesModal = useCallback(() => {
    setShowAddToSequencesModal((show) => !show);
  }, []);

  const toggleShowCreateTaskModal = useCallback(() => {
    setShowCreateTaskModal((show) => !show);
  }, []);

  const toggleShowAddToGroupsModal = useCallback(() => {
    setShowAddToGroupsModal((show) => !show);
  }, []);

  const toggleShowSlideout = useCallback(() => {
    setShowSlideout((show) => !show);
  }, []);

  const toggleShowPersonSlideout = useCallback((id) => {
    selectedPersonId.current = id;
    setShowPersonSlideout((show) => !show);
  }, []);

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("conferencesPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const setRefreshStats = useCallback((fn) => {
    onRefreshStats.current = fn;
  }, []);

  const [filterHeight] = useState(headerHeight + filterBaseHeight + tableRowHeight + statsHeight);

  const { data, onAdd, reset, clearSwrPages, loadMore, isRefreshing, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    params,
    baseUrl,
    resource: "conference",
    fetcher: getConferences
  });

  const updateFilter = useCallback(
    (filter) => {
      if (filter.params && filter.validFilters) {
        clearSwrPages(baseUrl, filter.params);
        setParams({ direction, ...filter.params });
      }
    },
    [baseUrl, clearSwrPages, direction]
  );

  const person = data?.person?.[selectedPersonId.current];
  const clearbitData = useMemo(
    () => data?.clearbit_data?.[person?.attributes?.clearbit_data_id],
    [data?.clearbit_data, person?.attributes?.clearbit_data_id]
  );
  const defaultChannels = useMemo(
    () => person?.attributes?.default_channel_ids?.map((channelId) => data.channel[channelId]),
    [data?.channel, person?.attributes?.default_channel_ids]
  );

  const { slideoutData: personSlideoutData } = usePersonSlideout({
    auth,
    online,
    clearbitData,
    resource: person,
    updateResource: onAdd,
    open: showPersonSlideout,
    channels: defaultChannels,
    closeSlideout: toggleShowPersonSlideout
  });

  const conferenceIds = useMemo(() => {
    return Object.keys(data?.conference || {}).reverse();
  }, [data?.conference]);

  const groupCounts = useMemo(() => {
    return conferenceIds.length ? [conferenceIds.length] : [];
  }, [conferenceIds.length]);

  const renderSkeleton = useCallback((rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={direction === "inbound" ? 11 : 10} />;
  }, []);

  const renderEmptyState = useCallback(() => <EmptyState type="call" />, []);

  const onCheckBoxChange = useCallback(
    (e) => handleCheckBoxChange(e, conferenceIds),
    [conferenceIds, handleCheckBoxChange]
  );

  const onCheckSelectAll = useCallback((e) => handleSelectAll(e, conferenceIds), [conferenceIds, handleSelectAll]);

  useEffect(() => {
    if (selectAll) onCheckSelectAll({ target: { checked: true } });
  }, [data, selectAll, onCheckSelectAll]);

  const refresh = useCallback(() => {
    onCheckSelectAll({ target: { checked: false } });
    reset();
    onRefreshStats.current?.();
  }, [onCheckSelectAll, reset]);

  const viewDetails = useCallback(
    (id) => {
      selectedConferenceId.current = id;
      toggleShowSlideout();
    },
    [toggleShowSlideout]
  );

  const renderHeader = useCallback(
    () => renderTableHeader({ selectAll, onCheckSelectAll }),
    [selectAll, onCheckSelectAll, renderTableHeader]
  );

  const renderRow = useCallback(
    (index) =>
      renderTableRow({
        data,
        index,
        selectAll,
        viewDetails,
        checkedItems,
        conferenceIds,
        onCheckBoxChange,
        toggleShowPersonSlideout
      }),
    [
      data,
      selectAll,
      viewDetails,
      checkedItems,
      conferenceIds,
      renderTableRow,
      onCheckBoxChange,
      toggleShowPersonSlideout
    ]
  );

  const renderCallDetailSlideout = useCallback(() => {
    const conference = data.conference?.[selectedConferenceId.current];
    const call =
      data.call?.[
        conference?.attributes?.[conference?.attributes?.direction === "inbound" ? "person_call_id" : "member_call_id"]
      ];
    const conferenceInteraction = data.conference_interaction?.[conference?.attributes.conference_interaction_id];
    const contact = data.person?.[conference?.attributes.person_id];
    const callDisposition = data.call_disposition?.[conference?.attributes.call_disposition_id];
    return (
      <LocalSlideOut open={showSlideout} extraClasses={["slideout", "profile-details"]}>
        <CallDetails
          auth={auth}
          call={call}
          mutate={onAdd}
          online={online}
          person={contact}
          conference={conference}
          callDisposition={callDisposition}
          closeSlideout={toggleShowSlideout}
          conferenceInteraction={conferenceInteraction}
        />
      </LocalSlideOut>
    );
  }, [auth, data, onAdd, online, showSlideout, toggleShowSlideout]);

  const onAddToGroups = useCallback(
    (values) => {
      if (!online) return undefined;

      const obj = stripValueObject(values);
      const peopleIds = {};
      getCheckedIds().forEach((id) => {
        peopleIds[data.conference[id].attributes.person_id] = true;
      });
      obj.people_ids = Object.keys(peopleIds);
      dispatchOtherReplay(onAddToGroups, values);

      return createGroupPeople(obj).then(toggleShowAddToGroupsModal).catch();
    },
    [data, getCheckedIds, online, createGroupPeople, toggleShowAddToGroupsModal]
  );

  const onAddToSequences = useCallback(
    (values) => {
      if (!online) return undefined;

      const obj = { sequence_id: values.sequence_id.value };
      const peopleIds = {};
      getCheckedIds().forEach((id) => {
        peopleIds[data.conference[id].attributes.person_id] = true;
      });
      obj.people_ids = Object.keys(peopleIds);
      dispatchOtherReplay(onAddToSequences, values);

      return createSequenceAudience(obj).then(toggleShowAddToSequencesModal).catch();
    },
    [data, online, getCheckedIds, createSequenceAudience, toggleShowAddToSequencesModal]
  );

  const onAddToDncs = useCallback(
    (type) => {
      if (!online) return undefined;

      dispatchOtherReplay(onAddToDncs);

      const phoneNumbers = {};
      getCheckedIds().forEach((id) => {
        phoneNumbers[
          data.conference_interaction[data.conference[id].attributes.conference_interaction_id].attributes.channel_name
        ] = true;
      });

      return createDnc({ type, blockables: Object.keys(phoneNumbers) })
        .then(closePrompt)
        .catch();
    },
    [data, online, createDnc, closePrompt, getCheckedIds]
  );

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

  const renderCreateModal = useCallback(() => {
    const peopleIds = {};
    getCheckedIds().forEach((id) => {
      const conference = data.conference[id];
      const person = data.person[conference.attributes.person_id];
      const clearbitData = data.clearbit_data?.[person.attributes.clearbit_data_id];
      const conferenceInteraction =
        data.conference_interaction[data.conference[id].attributes.conference_interaction_id];
      const channel = data.channel?.[conferenceInteraction.attributes.channel_id];
      peopleIds[person.id] = {
        person_id: person.id,
        value: channel.attributes.id,
        name: person.attributes.full_name,
        colorCode: person.attributes.color_code,
        initial: person.attributes.full_name?.[0],
        channel: conferenceInteraction.attributes.channel_name,
        imageUrl: clearbitData?.attributes?.email_data?.avatar,
        label: `${person.attributes.full_name} ${conferenceInteraction.attributes.channel_name}`.trim()
      };
    });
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
  }, [data, auth, online, getCheckedIds, showCreateTaskModal, toggleShowCreateTaskModal]);

  const triggerAddToDncs = useCallback(() => {
    updatePrompt({
      open: true,
      confirmText: "Add to Dnc",
      headerText: "Add contacts to Dnc",
      callback: () => onAddToDncs("for_dnc"),
      message: "Add selected contacts to Dnc?",
      disableWith: online ? undefined : "Add to Dnc"
    });
  }, [online, updatePrompt, onAddToDncs]);

  const triggerBlockContacts = useCallback(() => {
    updatePrompt({
      open: true,
      confirmText: "Block",
      headerText: "Block contacts",
      message: "Block selected contacts?",
      disableWith: online ? undefined : "Block",
      callback: () => onAddToDncs("for_blocklist")
    });
  }, [onAddToDncs, online, updatePrompt]);

  return (
    <>
      {renderCreateModal()}
      {renderAddToGroupsModal()}
      {renderCallDetailSlideout()}
      {renderAddToSequencesModal()}
      <LocalSlideOut open={showPersonSlideout} extraClasses={EXTRA_CLASSES}>
        {personSlideoutData}
      </LocalSlideOut>
      <section className="dashboard-wrapper">
        <CallsHeader
          auth={auth}
          online={online}
          refresh={refresh}
          direction={direction}
          refreshing={isRefreshing || refreshingReports}
        />
        <section className="dashboard-body">
          <section className="reports tab-content-wrapper is-opened">
            <InboundCallsFilter auth={auth} online={online} onChange={updateFilter} />
            <Reports
              auth={auth}
              online={online}
              params={params}
              direction={direction}
              setReportsData={setReportsData}
              setRefreshStats={setRefreshStats}
              setRefreshingReports={setRefreshingReports}
            />
            <div className="table-wrapper">
              <div
                className="table is-fullwidth calls fixed-width"
                style={{ height: `calc(100vh - ${filterHeight}px)` }}
              >
                <div className="table-body">
                  <GroupedTable
                    loadMore={loadMore}
                    loading={isLoadingMore}
                    skeleton={renderSkeleton}
                    groupCounts={groupCounts}
                    contentIds={conferenceIds}
                    groupContent={renderHeader}
                    renderContentRow={renderRow}
                    loaderRef={infiniteLoaderRef}
                    isReachingEnd={isReachingEnd}
                    fixedItemHeight={tableRowHeight}
                    noContentRenderer={renderEmptyState}
                  />
                </div>
              </div>
            </div>
          </section>
        </section>
        {checkedItems.size > 0 && (
          <CallsActionsBar
            auth={auth}
            selectedCount={checkedItems.size}
            triggerAddToDncs={triggerAddToDncs}
            triggerBlockContacts={triggerBlockContacts}
            toggleShowCreateTaskModal={toggleShowCreateTaskModal}
            toggleShowAddToGroupsModal={toggleShowAddToGroupsModal}
            toggleShowAddToSequencesModal={toggleShowAddToSequencesModal}
            conferenceCount={Object.values(reportsData?.conference || {})[0]?.attributes?.conferences_count}
          />
        )}
      </section>
    </>
  );
};

CallsList.propTypes = {
  online: PropTypes.bool.isRequired,
  createDnc: PropTypes.func.isRequired,
  selectAll: PropTypes.bool.isRequired,
  direction: PropTypes.string.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  getConferences: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  createGroupPeople: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  createSequenceAudience: PropTypes.func.isRequired,
  checkedItems: PropTypes.objectOf(PropTypes.any).isRequired
};

export default compose(
  withCheckboxes,
  connect(null, {
    createDnc,
    updatePrompt,
    getConferences,
    createGroupPeople,
    createSequenceAudience
  })
)(CallsList);
