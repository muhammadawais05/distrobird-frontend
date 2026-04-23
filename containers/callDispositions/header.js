import PropTypes from "prop-types";

import Image from "../../components/image";
import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";
import SuspenseComponent from "../../components/suspense";
import LineSkeleton from "../../components/skeletons/common/line";
import icons8BuyUpgradeImage from "../../public/images/icons8-buy-upgrade.svg";
import FeatureUpgradeTrigger1 from "../../components/payment/featureUpgradeTrigger1";

const Component = ({ auth, online, canCreate, licensedToCreate, handleCreateModal }) => {
  const renderUpgradeTrigger = () => (
    <FeatureUpgradeTrigger1
      permissionValue
      productKey="voice"
      tooltipClassName="right"
      featureKey="call_dispositions"
      permissionKey="call_dispositions_allowed"
      title="Get call disposition options and more"
    />
  );

  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title header-title">Call Disposition</span>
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
              component={() =>
                canCreate ? (
                  <button
                    type="button"
                    className={`button is-rounded is-dark ${licensedToCreate ? "" : "upgrade-dropdown"}`}
                    onClick={() => licensedToCreate && handleCreateModal()}
                  >
                    Add disposition&nbsp;&nbsp;
                    {!licensedToCreate && (
                      <div className="upgrade-container">
                        <Image alt="upgrade icon" src={icons8BuyUpgradeImage} />
                        {renderUpgradeTrigger()}
                      </div>
                    )}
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

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  canCreate: PropTypes.bool.isRequired,
  licensedToCreate: PropTypes.bool.isRequired,
  handleCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Component;
