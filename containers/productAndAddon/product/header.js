import PropTypes from "prop-types";

import TaskAction from "../../../components/taskAction";
import DialerAction from "../../../components/dialerAction";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const BillingHeader = ({
  auth,
  online,
  canEdit,
  hasLicenses,
  fetchedData,
  toggleShowBuyLicensesModal,
  toggleShowAssignLicenseModal
}) => {
  return (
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
          <div
            className="level-item header-icon-wrapper qtip tip-bottom"
            data-tip="Tasks"
          >
            <TaskAction auth={auth} />
          </div>
          <div className="level-item">
            <DialerAction auth={auth} online={online} />
          </div>
          <div className="level-item">
            <SuspenseComponent
              hasData
              auth={auth}
              data={fetchedData ? {} : undefined}
              skeleton={() => <LineSkeleton height={42} width={100} />}
              component={() =>
                canEdit ? (
                  <button
                    type="button"
                    onClick={toggleShowBuyLicensesModal}
                    className="header-action button is-outlined is-rounded"
                  >
                    Buy licenses
                  </button>
                ) : null
              }
            />
          </div>
          <div className="level-item">
            <SuspenseComponent
              hasData
              auth={auth}
              data={fetchedData ? {} : undefined}
              skeleton={() => <LineSkeleton height={42} width={100} />}
              component={() =>
                canEdit && hasLicenses ? (
                  <button
                    type="button"
                    onClick={() => toggleShowAssignLicenseModal()}
                    className="header-action button is-link is-rounded"
                  >
                    Assign
                  </button>
                ) : null
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};

BillingHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.func.isRequired,
  fetchedData: PropTypes.bool.isRequired,
  hasLicenses: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  toggleShowBuyLicensesModal: PropTypes.func.isRequired,
  toggleShowAssignLicenseModal: PropTypes.func.isRequired
};

export default BillingHeader;
