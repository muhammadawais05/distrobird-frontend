import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useCallback } from "react";

import getPath from "../../../config/url";
import { useWithSWR } from "../../../components/swr/withSWR";
import SuspenceComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";
import getTodaysStats from "../../../actions/reports/organizationStats/getTodaysStats";

const Stats = ({ auth, online, getTodaysStats }) => {
  const baseUrl = useMemo(() => {
    if (auth.organization) return getPath("todaysStatPath", { organization_id: auth.organization.id }).as;

    return "";
  }, [auth.organization]);

  const { data } = useWithSWR({ auth, online, baseUrl, fetcher: getTodaysStats });

  const renderSkeleton = useCallback(
    () => (
      <>
        {[0, 1, 2, 3, 4].map((digit) => (
          <div key={`setup-guide-stat-${digit}`} className="set-container-item-side-stat-info-item">
            <span>
              <LineSkeleton height={12} width={150} />
            </span>
            <h2>
              <LineSkeleton height={23} width={27} />
            </h2>
          </div>
        ))}
      </>
    ),
    []
  );

  const renderStats = useCallback(
    () => (
      <>
        <div className="set-container-item-side-stat-info-item">
          <span>Tasks due</span>
          <h2>{data.tasks_due_count}</h2>
        </div>
        <div className="set-container-item-side-stat-info-item">
          <span>Unread emails</span>
          <h2>N/A</h2>
        </div>
        <div className="set-container-item-side-stat-info-item">
          <span>Unread texts</span>
          <h2>N/A</h2>
        </div>
        <div className="set-container-item-side-stat-info-item">
          <span>Missed calls</span>
          <h2>{data.missed_calls_count}</h2>
        </div>
        <div className="set-container-item-side-stat-info-item">
          <span>Form submissions</span>
          <h2>{data.form_submissions_count}</h2>
        </div>
      </>
    ),
    [data]
  );

  return (
    <div className="set-container-item-side-stat">
      <SuspenceComponent hasData auth={auth} component={renderStats} skeleton={renderSkeleton} data={data} />
    </div>
  );
};

Stats.propTypes = {
  online: PropTypes.bool.isRequired,
  getTodaysStats: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getTodaysStats })(Stats);
