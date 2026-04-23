import PropTypes from "prop-types";

import TaskAction from "../../../components/taskAction";
import DialerAction from "../../../components/dialerAction";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";
import { useSiteVisitStateContext, useSiteVisitDispatchContext } from "../../../components/contexts/siteVisitor";

const Component = ({ auth, online }) => {
  const { isFeedPaused } = useSiteVisitStateContext();
  const siteVisitDispatchContext = useSiteVisitDispatchContext();

  const pauseFeed = () => siteVisitDispatchContext({ type: "PAUSE_FEED" });
  const refreshFeed = () => siteVisitDispatchContext({ type: "CONTINUE_FEED" });

  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">Site Visitors — Live</span>
            </p>
          </div>
        </div>

        <div className="level-right">
          <div className="level-item header-icon-wrapper qtip tip-bottom" data-tip="Tasks">
            <TaskAction auth={auth} />
          </div>
          <div className="level-item">
            <DialerAction auth={auth} online={online} />
          </div>
          <div className="level-item">
            <SuspenseComponent
              auth={auth}
              skeleton={() => <LineSkeleton height={42} width={150} />}
              component={() => (
                <button
                  type="button"
                  className="button is-rounded is-dark"
                  onClick={isFeedPaused ? refreshFeed : pauseFeed}
                >
                  {isFeedPaused ? "Refresh" : "Pause"} Feed
                </button>
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Component;
