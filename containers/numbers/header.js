import PropTypes from "prop-types";
import { useMemo } from "react";

import TaskAction from "../../components/taskAction";
import { checkMemberCan } from "../common/can/member";
import DialerAction from "../../components/dialerAction";
import SuspenseComponent from "../../components/suspense";
import { CREATE_NUMBERS } from "../../config/ability/constants";
import LineSkeleton from "../../components/skeletons/common/line";

const BUY_NUMBER_ACTIONS = [CREATE_NUMBERS];

const Header = ({ auth, online, toggleBuyModal }) => {
  const renderSkeleton = () => <LineSkeleton height={42} width={140} />;

  const canBuyNumbers = useMemo(() => checkMemberCan({ auth, actions: BUY_NUMBER_ACTIONS }), [auth]);

  const renderBuyNumberButton = () => (
    <button type="button" onClick={toggleBuyModal} className="button is-rounded is-dark">
      Buy numbers
    </button>
  );

  return (
    <section className="dashboard-nav with-sub-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">Numbers</span>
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
          {canBuyNumbers && (
            <div className="level-item">
              <SuspenseComponent
                hasData
                auth={auth}
                data={auth.member}
                skeleton={renderSkeleton}
                component={renderBuyNumberButton}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

Header.propTypes = {
  online: PropTypes.bool.isRequired,
  toggleBuyModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Header;
