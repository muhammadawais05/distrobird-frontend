import PropTypes from "prop-types";

import { numberWithCommas2 } from "../../../../lib/number";
import SuspenseComponent from "../../../../components/suspense";
import { generateStatusStat } from "../../../../lib/resourceUtil/reports/conferences";

const StatusStat = ({ auth, statusStat }) => {
  const statusStatSkeleton = () => <></>;

  const renderStatusStat = data => {
    const stat = generateStatusStat(data);
    return (
      <div className="reports-wrapper free-form">
        <div className="report-block has-6">
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {stat.online ? numberWithCommas2(stat.online) : 0}
            </h3>
            <p className="data-text">Reps online/logged in</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {stat.offline ? numberWithCommas2(stat.offline) : 0}
            </h3>
            <p className="data-text">Reps offline</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {stat.ready ? numberWithCommas2(stat.ready) : 0}
            </h3>
            <p className="data-text">Reps in ready status</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {stat.on_call ? numberWithCommas2(stat.on_call) : 0}
            </h3>
            <p className="data-text">Reps in calls</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {stat.in_acw ? numberWithCommas2(stat.in_acw) : 0}
            </h3>
            <p className="data-text">Reps in ACW</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {stat.on_pause ? numberWithCommas2(stat.on_pause) : 0}
            </h3>
            <p className="data-text">Reps on pause</p>
            <p className="data-subtext">&nbsp;</p>
          </div>
        </div>
      </div>
    );
  };

  const { data, isValidating } = statusStat;

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      component={renderStatusStat}
      skeleton={statusStatSkeleton}
      data={isValidating ? undefined : data}
    />
  );
};

StatusStat.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  statusStat: PropTypes.instanceOf(Object).isRequired
};

export default StatusStat;
