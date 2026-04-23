import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useEffect, useRef } from "react";

import getPath from "../../../config/url";
import { NO_FOCUS_REVALIDATION } from "../../../config/swr";
import { useWithSWR } from "../../../components/swr/withSWR";
import { formatMilliSecondTime } from "../../../lib/dateUtil";
import { useSiteVisitStateContext } from "../../../components/contexts/siteVisitor";
import getOnlineSiteVisitorsReport from "../../../actions/siteVisitors/getOnlineSiteVisitorsReport";

const DEFAULTS = {
  page_views_count: 0,
  site_visits_count: 0,
  site_visitors_count: 0,
  new_site_visitors_count: 0,
  site_visitors_duration_total: 0
};

const Report = ({ data }) => {
  let orgData = { ...DEFAULTS };

  if (data.data) {
    const { attributes = {} } = data.data.data[0] || {};
    orgData = { ...orgData, ...attributes };
  }

  // Avoid zero error
  const averageTime = orgData.site_visitors_count
    ? orgData.site_visitors_duration_total / orgData.site_visitors_count
    : 0;
  const returningVisitors = orgData.site_visitors_count - orgData.new_site_visitors_count;

  return (
    <>
      {orgData.site_visits_count > 0 && (
        <div className="reports-wrapper free-form small">
          <div className="report-block level">
            <div className="level-item has-text-centered">
              <div>
                <h3 className="data-head">{orgData.site_visits_count}</h3>
                <p className="data-text">Total Visits</p>
                {/* <p className="data-subtext">Up 32% | 24 hours</p> */}
              </div>
            </div>
            <div className="level-item has-text-centered">
              <div>
                <h3 className="data-head">{orgData.new_site_visitors_count}</h3>
                <p className="data-text">New Visitors</p>
                {/* <p className="data-subtext">Down 1.6% | 24 hours</p> */}
              </div>
            </div>
            <div className="level-item has-text-centered">
              <div>
                <h3 className="data-head">{returningVisitors}</h3>
                <p className="data-text">Returning Visitors</p>
                {/* <p className="data-subtext">Up 3.9% | 24 hours</p> */}
              </div>
            </div>
            <div className="level-item has-text-centered">
              <div>
                <h3 className="data-head">{orgData.page_views_count}</h3>
                <p className="data-text">Page Views</p>
                {/* <p className="data-subtext"> &nbsp; </p> */}
              </div>
            </div>
            <div className="level-item has-text-centered">
              <div>
                <h3 className="data-head">{formatMilliSecondTime(averageTime)}</h3>
                <p className="data-text">Average Time</p>
                {/* <p className="data-subtext">Down 1.6% | 24 hours</p> */}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

Report.defaultProps = {
  data: {}
};

Report.propTypes = {
  data: PropTypes.instanceOf(Object)
};

const SiteVisitorsReport = ({ auth, online, getOnlineSiteVisitorsReport }) => {
  const onReportMutate = useRef();
  const { refreshCounter } = useSiteVisitStateContext();

  const organizationId = auth.organization?.id;

  const baseUrl = useMemo(() => {
    return getPath("siteVisitorLiveReportsPath", {
      organization_id: organizationId
    }).as;
  }, [organizationId]);

  const setCallbacks = ({ mutateData }) => {
    onReportMutate.current = mutateData;
  };

  const { data, isRefreshing } = useWithSWR({
    auth,
    online,
    baseUrl,
    setCallbacks,
    config: NO_FOCUS_REVALIDATION,
    fetcher: getOnlineSiteVisitorsReport
  });

  useEffect(() => {
    if (refreshCounter && !isRefreshing) onReportMutate.current({});
  }, [isRefreshing, refreshCounter]);

  return <Report data={data} />;
};

SiteVisitorsReport.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getOnlineSiteVisitorsReport: PropTypes.func.isRequired
};

export default connect(null, { getOnlineSiteVisitorsReport })(SiteVisitorsReport);
