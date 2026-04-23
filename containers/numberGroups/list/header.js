import PropTypes from "prop-types";
import { useCallback, useMemo, useRef, useState } from "react";

import Image from "../../../components/image";
import getModel from "../../../config/modelMap";
import BuyNumbers from "../../numbers/buyNumbers";
import DistroModal from "../../../components/modal";
import TaskAction from "../../../components/taskAction";
import { checkMemberCan } from "../../common/can/member";
import DialerAction from "../../../components/dialerAction";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";
import icons8BuyUpgradeImage from "../../../public/images/icons8-buy-upgrade.svg";
import FeatureUpgradeTrigger1 from "../../../components/payment/featureUpgradeTrigger1";
import { CREATE_NUMBERS, USE_NUMBER_GROUPS, CREATE_NUMBER_GROUPS } from "../../../config/ability/constants";

const BUY_NUMBER_ACTIONS = [CREATE_NUMBERS];
const CREATE_ACTIONS = [CREATE_NUMBER_GROUPS];

const Header = ({ auth, online, toggleCreateModal }) => {
  const buyModalInitialValues = useRef();
  const [openBuyModal, setOpenBuyModal] = useState(false);

  const hasNumberGroupsLicense = useMemo(
    () =>
      checkMemberCan({
        auth,
        permissionType: "license",
        actions: [USE_NUMBER_GROUPS]
      }),
    [auth]
  );

  const canCreateNumberGroups = useMemo(
    () =>
      checkMemberCan({
        auth,
        actions: CREATE_ACTIONS
      }),
    [auth]
  );

  const renderSkeleton = useCallback(() => <LineSkeleton height={42} width={140} />, []);

  const canBuyNumbers = useMemo(() => checkMemberCan({ auth, actions: BUY_NUMBER_ACTIONS }), [auth]);

  const toggleBuyModal = useCallback(() => {
    setOpenBuyModal((state) => {
      if (!state)
        buyModalInitialValues.current = {
          assign_to_entity: "assignable",
          assignable: {
            label: auth.member.attributes.name,
            value: `${getModel("member")}-${auth.member.id}`
          }
        };
      return !state;
    });
  }, [auth.member?.attributes?.name, auth.member?.id]);

  const renderBuyNumberButton = useCallback(
    () => (
      <button type="button" onClick={toggleBuyModal} className="button is-rounded is-outlined">
        Buy numbers
      </button>
    ),
    [toggleBuyModal]
  );

  const renderCreateNumberGroupButton = useCallback(
    () => (
      <button
        type="button"
        onClick={!hasNumberGroupsLicense ? null : toggleCreateModal}
        className={`button is-link upgrade-dropdown ${!hasNumberGroupsLicense ? "upgrade-dropdown" : ""}`}
      >
        Create number groups
        {!hasNumberGroupsLicense && (
          <div className="upgrade-container">
            <Image src={icons8BuyUpgradeImage} alt="" />
            <FeatureUpgradeTrigger1
              permissionValue
              tooltipClassName="right"
              featureKey="number_groups"
              permissionKey="number_groups_allowed"
              title="Upgrade to use have access to Number groups"
            />
          </div>
        )}
      </button>
    ),
    [hasNumberGroupsLicense, toggleCreateModal]
  );

  const renderBuyNumberModal = () => {
    return (
      <DistroModal
        open={openBuyModal}
        closeModal={toggleBuyModal}
        options={{ blockScroll: false }}
        modalClass="buy-numbers-modal relay-modal"
      >
        <BuyNumbers
          auth={auth}
          online={online}
          closeModal={toggleBuyModal}
          initialValues={buyModalInitialValues.current}
        />
      </DistroModal>
    );
  };

  return (
    <>
      {renderBuyNumberModal()}
      <section className="dashboard-nav with-sub-nav">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <p className="subtitle">
                <span className="section-title">Number Groups</span>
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
            {canCreateNumberGroups && (
              <div className="level-item">
                <SuspenseComponent auth={auth} skeleton={renderSkeleton} component={renderCreateNumberGroupButton} />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

Header.propTypes = {
  online: PropTypes.bool.isRequired,
  toggleCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Header;
