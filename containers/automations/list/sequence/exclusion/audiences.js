import PropTypes from "prop-types";
import { useRef, useEffect } from "react";

import Audience from "./audience";
import UngroupedTable from "../../../../../components/infiniteLoader/ungroupedTable";

const Component = ({
  auth,
  data,
  clear,
  onAdd,
  online,
  dataIds,
  loadMore,
  busyObjects,
  isLoadingMore,
  isReachingEnd,
  setBusyObjects,
  revalidateCounter,
  sequenceAudiences,
  exclusionsAllowed,
  setSequenceAudiences
}) => {
  const revalidateCounterRef = useRef(revalidateCounter);

  const renderSkeleton = () => null;

  const renderEmptyState = () => null;

  const renderSequenceExclusionAudienceRow = (index) => {
    const { person, channel, sequence_audience, sequence_exclusion_audience } = data;

    const sequenceExclusionAudience = sequence_exclusion_audience[dataIds[index]];
    const sequenceAudience = sequence_audience[sequenceExclusionAudience.attributes.sequence_audience_id];
    const personData = person[sequenceAudience.attributes.person_id];
    const email = channel[personData.attributes.email_id];
    const phoneNumber = channel[personData.attributes.phone_number_id];

    return (
      <Audience
        auth={auth}
        email={email}
        online={online}
        key={personData.id}
        person={personData}
        phoneNumber={phoneNumber}
        busyObjects={busyObjects}
        setBusyObjects={setBusyObjects}
        sequenceAudience={sequenceAudience}
        exclusionsAllowed={exclusionsAllowed}
        setSequenceAudiences={setSequenceAudiences}
        sequenceExclusionAudience={sequenceExclusionAudience}
      />
    );
  };

  // NOTE: clear the store when component unmounts
  useEffect(() => {
    return () => {
      clear();
    };
  }, [clear]);

  // NOTE: If an exclusion status changes, notify other exclusions to revalidate and update their audience data
  useEffect(() => {
    if (revalidateCounter !== revalidateCounterRef.current) {
      revalidateCounterRef.current = revalidateCounter;
      onAdd({}, true);
    }
  }, [revalidateCounter, onAdd]);

  // TODO: This is for scrolling...causes swrPages to rerun..FIX!!!
  // NOTE: This logic helps notify other exclusions to update their common audience data
  // useEffect(() => {
  //   if (data?.sequence_audience) setSequenceAudiences(data.sequence_audience);
  // }, [data?.sequence_audience, setSequenceAudiences]);

  // NOTE: we only want this to run when sequenceAudiences change
  // NOTE: Update audience data when another exclusion has an update
  useEffect(() => {
    if (
      data?.sequence_audience &&
      Object.keys(sequenceAudiences).length &&
      sequenceAudiences !== data.sequence_audience
    )
      onAdd({ sequence_audience: sequenceAudiences }, false, true);
  }, [sequenceAudiences]);

  return (
    <div className="settings-block-body">
      <div className="settings-group">
        <div className="exclusions-block body-content">
          <div className="exclusions-block-body" style={{ height: "200px" }}>
            <UngroupedTable
              loadMore={loadMore}
              contentIds={dataIds}
              loading={isLoadingMore}
              skeleton={renderSkeleton}
              isReachingEnd={isReachingEnd}
              noContentRenderer={renderEmptyState}
              renderContentRow={renderSequenceExclusionAudienceRow}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

Component.defaultProps = {
  days: undefined
};

Component.propTypes = {
  days: PropTypes.number,
  online: PropTypes.bool.isRequired,
  setBusyObjects: PropTypes.func.isRequired,
  exclusionsAllowed: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  revalidateCounter: PropTypes.number.isRequired,
  setSequenceAudiences: PropTypes.func.isRequired,
  sequenceExclusionId: PropTypes.string.isRequired,
  busyObjects: PropTypes.instanceOf(Object).isRequired,
  sequenceAudiences: PropTypes.instanceOf(Object).isRequired
};

export default Component;
