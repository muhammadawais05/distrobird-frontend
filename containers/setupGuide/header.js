import PropTypes from "prop-types";
import { useCallback } from "react";

import { capitalize } from "../../lib/object";
import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";
import SuspenceComponent from "../../components/suspense";
import LineSkeleton from "../../components/skeletons/common/line";

const Header = ({ auth, online }) => {
  const component = useCallback(() => `Welcome, ${capitalize(auth.member.attributes.name.split(" ")[0])}`, [auth]);

  const skeleton = useCallback(() => <LineSkeleton width={150} height={30} />, []);

  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">
                <SuspenceComponent auth={auth} skeleton={skeleton} component={component} />
              </span>
            </p>
          </div>
        </div>
        <div className="level-right">
          <div data-tip="Tasks" className="level-item header-icon-wrapper qtip tip-bottom">
            <TaskAction auth={auth} />
          </div>
          <div className="level-item">
            <DialerAction auth={auth} online={online} />
          </div>
        </div>
      </div>
    </section>
  );
};

Header.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Header;
