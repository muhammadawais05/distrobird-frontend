import PropTypes from "prop-types";
import { useMemo, useEffect, useCallback } from "react";

import getPath from "../../../../config/url";
import { numberWithCommas2 } from "../../../../lib/number";
import { useWithSWR } from "../../../../components/swr/withSWR";
import SuspenseComponent from "../../../../components/suspense";
import { DISABLE_ALL_REVALIDATION } from "../../../../config/swr";
import { parseCallStats } from "../../../../lib/resourceUtil/campaign";
import SequenceStatsSkeleton from "../../../../components/skeletons/sequences/stats";

const chunkSize = 6;

const CallStats = ({ auth, online, sequenceId, setRefresh, fetcher }) => {
  const baseUrl = useMemo(() => {
    if (auth.organization?.id && sequenceId) {
      return getPath("sequenceStatsPath", {
        id: sequenceId,
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id, sequenceId]);

  const callParams = useMemo(() => ({ type: "call" }), []);
  const dispositionParams = useMemo(() => ({ type: "call_disposition" }), []);

  const { data: callData, mutateData: callMutateData, isValidating: isValidatingCallData } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher,
    params: callParams,
    config: DISABLE_ALL_REVALIDATION
  });

  const {
    data: dispositionData,
    mutateData: dispositionMutateData,
    isValidating: isValidatingDispositionData
  } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher,
    params: dispositionParams,
    config: DISABLE_ALL_REVALIDATION
  });

  useEffect(() => {
    setRefresh(() => {
      callMutateData({}, true);
      dispositionMutateData({}, true);
    });
  }, [callMutateData, dispositionMutateData, setRefresh]);

  const renderStats = useCallback(() => {
    const sequence = Object.values(callData.sequence)[0];
    const arr = Object.values(parseCallStats(sequence, dispositionData.sequence));
    const groups = arr.map((e, i) => (i % chunkSize === 0 ? arr.slice(i, i + chunkSize) : null)).filter((e) => e);
    return (
      <>
        {groups.map((items, idx) => {
          const fullLength = items.length === 6;
          return (
            <div key={`call-stat-group-${idx}`} className={`stats-wrapper inline${fullLength ? " has-6" : ""}`}>
              {items.map((stat) => (
                <div key={`${stat.label}-audience-stat`} className="stats-group">
                  <h6 className="stats-head">{numberWithCommas2(stat.count)}</h6>
                  <p className="stats-text">{stat.label}</p>
                  {stat.percentage === undefined ? (
                    <p className="stats-subtext">&nbsp;</p>
                  ) : (
                    <p className="stats-subtext">{`${stat.percentage}%`}</p>
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </>
    );
  }, [callData?.sequence, dispositionData]);

  return (
    <div className="reports-content-block col-12 row-8">
      <div className="block-header">
        <h6 className="header-text">
          <b>Call overview</b>
        </h6>
        <div className="right" />
      </div>
      <div className="block-body">
        <SuspenseComponent
          hasData
          auth={auth}
          component={renderStats}
          skeleton={SequenceStatsSkeleton}
          data={!isValidatingCallData && !isValidatingDispositionData && callData ? dispositionData : undefined}
        />
      </div>
    </div>
  );
};

CallStats.defaultProps = {
  sequenceId: undefined
};

CallStats.propTypes = {
  sequenceId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  fetcher: PropTypes.func.isRequired,
  setRefresh: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default CallStats;
