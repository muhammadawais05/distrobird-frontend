import PropTypes from "prop-types";
import { useCallback } from "react";

import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";
import SuspenseComponent from "../../components/suspense";
import LineSkeleton from "../../components/skeletons/common/line";

const CouponHeader = ({ auth, online, toggleCouponModal }) => {
  const renderCreateNew = useCallback(() => {
    return (
      <button type="button" onClick={toggleCouponModal} className="button is-link">
        <span>Create new</span>
      </button>
    );
  }, [toggleCouponModal]);

  const renderSkeleton = useCallback(() => {
    return <LineSkeleton width={120} height={42} />;
  }, []);

  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">Coupons</span>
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
          <div className="level-item">
            <SuspenseComponent auth={auth} skeleton={renderSkeleton} component={renderCreateNew} />
          </div>
        </div>
      </div>
    </section>
  );
};

CouponHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  toggleCouponModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default CouponHeader;
