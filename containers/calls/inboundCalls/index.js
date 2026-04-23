import PropTypes from "prop-types";
import { useCallback } from "react";

import CallsList from "../list";
import InboundCallRow from "./row.js";
import getModel from "../../../config/modelMap";
import Checkbox from "../../../components/inputs/checkbox";

const InboundCalls = ({ auth, online }) => {
  const renderTableHeader = useCallback(
    ({ selectAll, onCheckSelectAll }) => (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={onCheckSelectAll} />
          </div>
          <div className="table-cell">From</div>
          <div className="table-cell has-channel-icon" />
          <div className="table-cell">To</div>
          <div className="table-cell">Rep.</div>
          <div className="table-cell">Date</div>
          <div className="table-cell">Time</div>
          <div className="table-cell">Action</div>
          <div className="table-cell">Connection status</div>
          <div className="table-cell">Callback status</div>
          <div className="table-cell">Duration</div>
          <div className="table-cell">Disposition</div>
        </div>
      </div>
    ),
    []
  );

  const renderTableRow = useCallback(
    ({
      data,
      index,
      selectAll,
      viewDetails,
      checkedItems,
      conferenceIds,
      onCheckBoxChange,
      toggleShowPersonSlideout
    }) => {
      const conference = data.conference[conferenceIds[index]];
      const call = data.call[conference.attributes.person_call_id];
      const conferenceInteraction = data.conference_interaction[conference.attributes.conference_interaction_id];
      const person = data.person[conference.attributes.person_id];
      const clearbitData = data.clearbit_data?.[person.attributes.clearbit_data_id];
      const member = data.member?.[conference.attributes.member_id];
      const callDisposition = data.call_disposition?.[conference.attributes.call_disposition_id];
      const callable = (conference.attributes.callable_type === getModel("member") ? data.member : data.team)[
        conference.attributes.callable_id
      ];
      const phoneNumber = data.channel[conferenceInteraction.attributes.channel_id];
      return (
        <InboundCallRow
          auth={auth}
          call={call}
          index={index}
          member={member}
          person={person}
          callable={callable}
          key={conference.id}
          selectAll={selectAll}
          conference={conference}
          viewDetails={viewDetails}
          phoneNumber={phoneNumber}
          clearbitData={clearbitData}
          checkedItems={checkedItems}
          callDisposition={callDisposition}
          handleSelectConference={onCheckBoxChange}
          toggleShowPersonSlideout={toggleShowPersonSlideout}
        />
      );
    },
    [auth]
  );
  return (
    <CallsList
      auth={auth}
      online={online}
      direction="inbound"
      renderTableRow={renderTableRow}
      renderTableHeader={renderTableHeader}
    />
  );
};

InboundCalls.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default InboundCalls;
