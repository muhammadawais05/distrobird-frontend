import PropTypes from "prop-types";

import { formatMilliSecondTime } from "../../../lib/dateUtil";

const DEFAULTS = {
  page_views_count: 0,
  site_visitors_count: 0,
  new_site_visitors_count: 0,
  site_visitors_duration_total: 0
};

const Report = ({ data }) => {
  const { attributes = {} } = data.organization_stat ? Object.values(data.organization_stat)[0] : {};
  const orgData = { ...DEFAULTS, ...attributes };

  // Avoid zero error
  const averageTime = orgData.site_visitors_count
    ? orgData.site_visitors_duration_total / orgData.site_visitors_count
    : 0;
  const returningVisitors = orgData.site_visitors_count - orgData.new_site_visitors_count;

  const isReportPresent = Object.keys(attributes).length > 0;

  return (
    <>
      {isReportPresent && (
        <div className="reports-wrapper free-form small">
          <div className="report-block level">
            <div className="level-item has-text-centered">
              <div>
                <h3 className="data-head">{orgData.site_visitors_count}</h3>
                <p className="data-text">Total Visitors</p>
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

export default Report;
