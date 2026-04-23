import PropTypes from "prop-types";

import TaskAction from "../../../components/taskAction";
import DialerAction from "../../../components/dialerAction";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const BillingHeader = ({
  auth,
  stbpp,
  online,
  canEdit,
  fetchedData,
  toggleShowBuyModal,
  platformSubscription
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
                canEdit &&
                (stbpp.attributes.restrictions.num_of_units ||
                  !platformSubscription) ? (
                  <button
                    type="button"
                    onClick={toggleShowBuyModal}
                    className="header-action button is-dark is-rounded"
                  >
                    Purchase addon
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

BillingHeader.defaultProps = {
  stbpp: undefined,
  platformSubscription: undefined
};

BillingHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.func.isRequired,
  stbpp: PropTypes.instanceOf(Object),
  fetchedData: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  toggleShowBuyModal: PropTypes.func.isRequired,
  platformSubscription: PropTypes.instanceOf(Object)
};

export default BillingHeader;
