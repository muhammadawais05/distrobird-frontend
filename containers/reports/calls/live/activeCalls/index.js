import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useState, useEffect, useCallback } from "react";

import ActiveCallRow from "./row";
import getPath from "../../../../../config/url";
import {
  MONITOR_CONFERENCE,
  BARGE_INTO_CONFERENCE,
  WHISPER_IN_CONFERENCE
} from "../../../../../config/ability/constants";
import Image from "../../../../../components/image";
import { checkMemberCan } from "../../../../common/can/member";
import dncEmptyImage from "../../../../../public/images/dnc-empty.png";
import updateCallData from "../../../../../actions/calls/updateCallData";
import useWithSwrPages from "../../../../../components/swr/withSwrPages";
import QueryFilter from "../../../../../components/queryBuilder/queryFilter";
import { normalizePersonPayload } from "../../../../../lib/resourceUtil/call";
import GroupedTable from "../../../../../components/infiniteLoader/groupedTable";
import provisionConference from "../../../../../actions/conferences/provisionConference";
import RegularTableSkeleton from "../../../../../components/skeletons/table/regularTable";
import getLiveConferences from "../../../../../actions/reports/conferences/getLiveConferences";
import { tableRowHeight, dispatchOtherReplay, getTableWrapperHeight } from "../../../../../lib/object";

const monitorActions = [MONITOR_CONFERENCE];
const bargeActions = [BARGE_INTO_CONFERENCE];
const whisperActions = [WHISPER_IN_CONFERENCE];
const queryFilterParams = { page: "active_calls_page" };

const ActiveCalls = ({
  auth,
  online,
  canRead,
  updateCallData,
  currentCallData,
  getLiveConferences,
  provisionConference,
  client: telnyxClient,
  setRefreshActiveCalls
}) => {
  const [activeCallsParams, setActiveCallsParams] = useState({});

  const licensedToBargeIn = useMemo(() => checkMemberCan({ auth, actions: bargeActions }), [auth]);
  const licensedToMonitor = useMemo(() => checkMemberCan({ auth, actions: monitorActions }), [auth]);
  const licensedToWhisper = useMemo(() => checkMemberCan({ auth, actions: whisperActions }), [auth]);

  const baseUrl = useMemo(() => {
    if (auth.organization?.id && canRead) {
      return getPath("liveConferencesPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [canRead, auth.organization?.id]);

  const { data, loadMore, isReachingEnd, isLoadingMore, reset } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    resource: "conference",
    params: activeCallsParams,
    fetcher: getLiveConferences
  });

  const activeCallIds = useMemo(() => {
    return Object.keys(data?.conference || {});
  }, [data?.conference]);

  const groupCounts = useMemo(() => {
    return activeCallIds.length ? [activeCallIds.length] : [];
  }, [activeCallIds.length]);

  useEffect(() => {
    setRefreshActiveCalls(() => reset());
  }, [reset, setRefreshActiveCalls]);

  const renderActiveCallsSkeleton = useCallback((rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={5} />;
  }, []);

  const onFilterChange = useCallback(({ validFilters, params }) => {
    if (validFilters) setActiveCallsParams(params);
  }, []);

  const setCurrentCallData = useCallback(
    (obj) => {
      updateCallData({ currentCallData: obj });
    },
    [updateCallData]
  );

  const provision = useCallback(
    ({ id, mode }) => {
      dispatchOtherReplay(provision, { id, mode });

      const conference = data.conference[id];
      const conferenceInteraction = data.conference_interaction[conference.attributes.conference_interaction_id];

      provisionConference({
        mode,
        conference_id: id,
        call_action: "barge_in"
      })
        .then((response) => {
          if (response?.data?.success) {
            setCurrentCallData(normalizePersonPayload(response.data.call));
            telnyxClient.newCall({
              callerNumber: conference.attributes.source_name,
              destinationNumber: conferenceInteraction.attributes.channel_name
            });
          } else {
            setCurrentCallData(undefined);
          }
        })
        .catch(() => {
          setCurrentCallData(undefined);
        });
    },
    [data.conference, data.conference_interaction, provisionConference, setCurrentCallData, telnyxClient]
  );

  const bargeIn = useCallback(
    (id, mode) => {
      if (!online || currentCallData || !telnyxClient) return;

      setCurrentCallData({});
      provision({ id, mode });
    },
    [currentCallData, online, provision, setCurrentCallData, telnyxClient]
  );

  const renderActiveCallsTableHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">Time</div>
          <div className="table-cell">Teammate</div>
          <div className="table-cell">Direction</div>
          <div className="table-cell">Contact</div>
          <div className="table-cell">Connection status</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }, []);

  const renderActiveCallsTableRow = useCallback(
    (index) => {
      const conference = data.conference[activeCallIds[index]];
      const conferenceInteraction = data.conference_interaction[conference.attributes.conference_interaction_id];
      const person = data.person[conference.attributes.person_id];
      const clearbitData = data.clearbit_data?.[person.attributes.clearbit_data_id];
      const member = data.member?.[conference.attributes.member_id];
      return (
        <ActiveCallRow
          auth={auth}
          person={person}
          member={member}
          online={online}
          bargeIn={bargeIn}
          key={conference.id}
          conference={conference}
          telnyxClient={telnyxClient}
          clearbitData={clearbitData}
          currentCallData={currentCallData}
          licensedToMonitor={licensedToMonitor}
          licensedToWhisper={licensedToWhisper}
          licensedToBargeIn={licensedToBargeIn}
          conferenceInteraction={conferenceInteraction}
        />
      );
    },
    [
      data,
      auth,
      online,
      bargeIn,
      telnyxClient,
      activeCallIds,
      currentCallData,
      licensedToBargeIn,
      licensedToMonitor,
      licensedToWhisper
    ]
  );

  const renderEmptyState = () => (
    <div className="table-empty-box">
      <Image src={dncEmptyImage} alt="" />
      <br />
      <p>No on-going calls</p>
    </div>
  );

  return (
    <div>
      <h6 className="header-text">
        <b>Active calls</b>
      </h6>
      <div className="table-options-wrapper">
        <div className="table-options-group level">
          <div className="level-left filters-section delete-people">
            <QueryFilter auth={auth} online={online} onChange={onFilterChange} params={queryFilterParams} />
          </div>
        </div>
      </div>
      <div className="table-wrapper">
        {activeCallIds.length ? (
          <div
            className="table no-checkboxes is-fullwidth fixed-width is-ex"
            style={{ height: getTableWrapperHeight(activeCallIds.length) }}
          >
            <div className="table-body">
              <GroupedTable
                loadMore={loadMore}
                loading={isLoadingMore}
                groupCounts={groupCounts}
                contentIds={activeCallIds}
                isReachingEnd={isReachingEnd}
                fixedItemHeight={tableRowHeight}
                skeleton={renderActiveCallsSkeleton}
                groupContent={renderActiveCallsTableHeader}
                renderContentRow={renderActiveCallsTableRow}
              />
            </div>
          </div>
        ) : (
          renderEmptyState()
        )}
      </div>
    </div>
  );
};

const mapStateToProps = ({ telnyxClient: { client }, call: { currentCallData } }) => {
  return {
    client,
    currentCallData
  };
};

ActiveCalls.defaultProps = {
  client: null,
  currentCallData: undefined
};

ActiveCalls.propTypes = {
  online: PropTypes.bool.isRequired,
  canRead: PropTypes.bool.isRequired,
  client: PropTypes.instanceOf(Object),
  updateCallData: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  currentCallData: PropTypes.instanceOf(Object),
  getLiveConferences: PropTypes.func.isRequired,
  provisionConference: PropTypes.func.isRequired,
  setRefreshActiveCalls: PropTypes.func.isRequired
};

export default connect(mapStateToProps, {
  updateCallData,
  getLiveConferences,
  provisionConference
})(ActiveCalls);
