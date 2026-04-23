import PropTypes from "prop-types";

import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";
import SuspenseComponent from "../../components/suspense";
import useOrgBalance from "../../components/hooks/useOrgBalance";
import LineSkeleton from "../../components/skeletons/common/line";

const BillingHeader = ({ auth, online, canEdit }) => {
  const { toggleAddCredit } = useOrgBalance();

  return (
    <>
      <section className="dashboard-nav">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <p className="subtitle">
                <span className="section-title">Billing</span>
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
                skeleton={() => <LineSkeleton height={42} width={100} />}
                component={() =>
                  canEdit ? (
                    <button type="button" onClick={() => toggleAddCredit(true)} className="button is-link">
                      Add credit
                    </button>
                  ) : null
                }
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

BillingHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default BillingHeader;
