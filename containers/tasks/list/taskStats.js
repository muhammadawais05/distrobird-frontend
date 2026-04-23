import PropTypes from "prop-types";

import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const TaskStats = ({ auth, taskStats, isValidating }) => {
  const stats = Object.values(taskStats?.task || {})[0];

  const renderSkeleton = () => <LineSkeleton height={25} width={25} />;

  const renderStat = (stat) => stats.attributes[stat];

  return (
    <div className="filters-wrapper-stats">
      <div className="stats-block">
        <h3 className="data-head">
          <SuspenseComponent
            hasData
            auth={auth}
            skeleton={renderSkeleton}
            data={isValidating ? undefined : stats}
            component={() => renderStat("past_due_count")}
          />
        </h3>
        <p className="data-text">Past due</p>
      </div>
      <div className="stats-block">
        <h3 className="data-head">
          <SuspenseComponent
            hasData
            auth={auth}
            skeleton={renderSkeleton}
            data={isValidating ? undefined : stats}
            component={() => renderStat("due_today_count")}
          />
        </h3>
        <p className="data-text">Due today</p>
      </div>
      <div className="stats-block">
        <h3 className="data-head">
          <SuspenseComponent
            hasData
            auth={auth}
            skeleton={renderSkeleton}
            data={isValidating ? undefined : stats}
            component={() => renderStat("upcoming_count")}
          />
        </h3>
        <p className="data-text">Upcoming</p>
      </div>
    </div>
  );
};

TaskStats.defaultProps = {
  taskStats: undefined
};

TaskStats.propTypes = {
  taskStats: PropTypes.instanceOf(Object),
  isValidating: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default TaskStats;
