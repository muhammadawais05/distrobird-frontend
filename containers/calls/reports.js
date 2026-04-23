import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useEffect } from "react";

import getPath from "../../config/url";
import { numberWithCommas2 } from "../../lib/number";
import { formatTableDuration } from "../../lib/dateUtil";
import { useWithSWR } from "../../components/swr/withSWR";
import SuspenseComponent from "../../components/suspense";
import ConferenceReports from "../../components/skeletons/conferences/reports";
import getConferencesStats from "../../actions/conferences/getConferencesStats";

const CallsIndexReports = ({
  auth,
  online,
  params,
  direction,
  setReportsData,
  setRefreshStats,
  getConferencesStats,
  setRefreshingReports
}) => {
  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("conferenceIndexStatsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  const { data, mutateData, isValidating } = useWithSWR({
    auth,
    params,
    online,
    baseUrl,
    fetcher: getConferencesStats
  });

  const conference = Object.values(data?.conference || {})[0];

  useEffect(() => {
    setRefreshStats(() => {
      mutateData({}, true);
    });
  }, [mutateData, setRefreshStats]);

  useEffect(() => {
    setRefreshingReports(conference && isValidating);
  }, [isValidating, conference, setRefreshingReports]);

  useEffect(() => {
    setReportsData(data);
  }, [data, setReportsData]);

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      data={conference}
      skeleton={ConferenceReports}
      component={() => (
        <div className="reports-wrapper free-form">
          <div className="report-block level">
            <div className="level-item has-text-centered">
              <h3 className="data-head">{numberWithCommas2(conference.attributes.conferences_count || 0)}</h3>
              <p className="data-text">Total Number of Calls</p>
            </div>
            {direction === "inbound" && (
              <div className="level-item has-text-centered">
                <h3 className={`data-head${conference.attributes.missed_calls_count ? " has-text-danger" : ""}`}>
                  {numberWithCommas2(conference.attributes.missed_calls_count || 0)}
                </h3>
                <p className={`data-text${conference.attributes.missed_calls_count ? " has-text-danger" : ""}`}>
                  Total Missed Calls
                </p>
              </div>
            )}
            <div className="level-item has-text-centered">
              <h3 className="data-head">{numberWithCommas2(conference.attributes.callers_count || 0)}</h3>
              <p className="data-text">Number of Callers</p>
            </div>
            <div className="level-item has-text-centered">
              <h3 className="data-head">{formatTableDuration(conference.attributes.total_duration || 0)}</h3>
              <p className="data-text">Total Duration</p>
            </div>
          </div>
        </div>
      )}
    />
  );
};

CallsIndexReports.propTypes = {
  online: PropTypes.bool.isRequired,
  direction: PropTypes.string.isRequired,
  setReportsData: PropTypes.func.isRequired,
  setRefreshStats: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getConferencesStats: PropTypes.func.isRequired,
  setRefreshingReports: PropTypes.func.isRequired,
  params: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getConferencesStats })(CallsIndexReports);
