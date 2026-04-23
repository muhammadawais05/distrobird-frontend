import PropTypes from "prop-types";
import { useCallback } from "react";

import Image from "../../../components/image";
import TaskAction from "../../../components/taskAction";
import DialerAction from "../../../components/dialerAction";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";
import icons8BuyUpgradeImage from "../../../public/images/icons8-buy-upgrade.svg";

import FeatureUpgradeTrigger1 from "../../../components/payment/featureUpgradeTrigger1";

const Header = ({
  auth,
  online,
  setOpenModal,
  automationType,
  licensedToCreate,
  canCreateSequence,
  canCreateWorkflow
}) => {
  const renderSkeleton = useCallback(() => <LineSkeleton height={42} width={140} />, []);

  const onCreateClick = useCallback(() => {
    if (licensedToCreate) setOpenModal(true);
  }, [licensedToCreate, setOpenModal]);

  const renderUpgradeTrigger = useCallback(
    () => (
      <FeatureUpgradeTrigger1
        permissionValue
        featureKey="workflows"
        tooltipClassName="right"
        title="Create workflows and more"
        permissionKey="max_num_of_worklfows"
        productKey="campaigns_and_sequences"
      />
    ),
    []
  );

  const renderCreateButton = useCallback(
    () =>
      ((canCreateSequence && automationType === "sequence") ||
        (canCreateWorkflow && automationType === "workflow")) && (
        <button
          type="button"
          aria-haspopup="true"
          onClick={onCreateClick}
          className={`button is-link ${automationType != "workflow" || licensedToCreate ? "" : "upgrade-dropdown"}`}
        >
          Create {automationType}
          {automationType === "workflow" && !licensedToCreate && (
            <div className="upgrade-container">
              <Image alt="upgrade icon" className="upgrade-icon" src={icons8BuyUpgradeImage} />
              {renderUpgradeTrigger()}
            </div>
          )}
        </button>
      ),
    [onCreateClick, automationType, licensedToCreate, canCreateSequence, canCreateWorkflow, renderUpgradeTrigger]
  );

  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">All automations</span>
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
            <div className="dropdown upgrade-dropdown">
              <SuspenseComponent
                hasData
                auth={auth}
                data={auth.member}
                skeleton={renderSkeleton}
                component={renderCreateButton}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Header.defaultProps = {
  automationType: undefined
};

Header.propTypes = {
  automationType: PropTypes.string,
  online: PropTypes.bool.isRequired,
  setOpenModal: PropTypes.func.isRequired,
  licensedToCreate: PropTypes.bool.isRequired,
  canCreateSequence: PropTypes.bool.isRequired,
  canCreateWorkflow: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Header;
