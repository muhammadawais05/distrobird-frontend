import PropTypes from "prop-types";
import { useMemo, useEffect, useCallback } from "react";

import getPath from "../../../../config/url";
import { numberWithCommas2 } from "../../../../lib/number";
import { useWithSWR } from "../../../../components/swr/withSWR";
import SuspenseComponent from "../../../../components/suspense";
import { DISABLE_ALL_REVALIDATION } from "../../../../config/swr";
import { parseAudienceStats } from "../../../../lib/resourceUtil/campaign";
import SequenceStatsSkeleton from "../../../../components/skeletons/sequences/stats";

const AudiencesStats = ({ auth, online, sequenceId, setRefresh, fetcher }) => {
  const baseUrl = useMemo(() => {
    if (auth.organization?.id && sequenceId) {
      return getPath("sequenceStatsPath", {
        id: sequenceId,
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id, sequenceId]);

  const params = useMemo(() => ({ type: "audience" }), []);

  const { data, mutateData, isValidating } = useWithSWR({
    auth,
    params,
    online,
    baseUrl,
    fetcher,
    config: DISABLE_ALL_REVALIDATION
  });

  useEffect(() => {
    setRefresh(() => mutateData({}, true));
  }, [mutateData, setRefresh]);

  const renderStats = useCallback(() => {
    const sequence = Object.values(data.sequence)[0];
    const stats = parseAudienceStats(sequence);
    return (
      <div className="stats-wrapper inline">
        {Object.values(stats).map((stat) => (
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
  }, [data?.sequence]);

  return (
    <div className="reports-content-block col-12 row-8">
      <div className="block-header">
        <h6 className="header-text">
          <b>Audience overview</b>
        </h6>
        <div className="right" />
      </div>
      <div className="block-body">
        <SuspenseComponent
          hasData
          auth={auth}
          component={renderStats}
          skeleton={SequenceStatsSkeleton}
          data={isValidating ? undefined : data}
        />
      </div>
    </div>
  );
};

AudiencesStats.defaultProps = {
  sequenceId: undefined
};

AudiencesStats.propTypes = {
  sequenceId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  fetcher: PropTypes.func.isRequired,
  setRefresh: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default AudiencesStats;
