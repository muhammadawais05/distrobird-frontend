import Link from "next/link";
import PropTypes from "prop-types";
import { useMemo } from "react";

import getPath from "../../../config/url";
import TaskAction from "../../../components/taskAction";
import { checkMemberCan } from "../../common/can/member";
import DialerAction from "../../../components/dialerAction";
import SuspenseComponent from "../../../components/suspense";
import { CREATE_NUMBERS } from "../../../config/ability/constants";
import LineSkeleton from "../../../components/skeletons/common/line";

const BUY_NUMBER_ACTIONS = [CREATE_NUMBERS];

const Header = ({ auth, online, numberGroup, toggleBuyModal }) => {
  const renderSkeleton = () => <LineSkeleton height={42} width={140} />;

  const canBuyNumbers = useMemo(
    () => checkMemberCan({ auth, actions: BUY_NUMBER_ACTIONS }),
    [auth]
  );

  const renderBuyNumberButton = () => (
    <a onClick={toggleBuyModal} className="button is-rounded is-outlined">
      Buy numbers
    </a>
  );

  const renderIndexButton = () => (
    <Link
      passHref
      href={
        getPath("numberGroupsPath", {
          organization_id: auth.organization.attributes.slug
        }).as
      }
    >
      <a className="button is-rounded is-dark">Return to Index</a>
    </Link>
  );

  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">
                <SuspenseComponent
                  hasData
                  auth={auth}
                  data={numberGroup?.attributes?.name}
                  component={() => numberGroup.attributes.name}
                  skeleton={() => <LineSkeleton height={20} width={160} />}
                />
              </span>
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

          <div className="level-item">
            <SuspenseComponent
              hasData
              auth={auth}
              skeleton={renderSkeleton}
              component={renderIndexButton}
              data={auth.organization?.attributes?.slug}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

Header.defaultProps = {
  numberGroup: undefined
};

Header.propTypes = {
  online: PropTypes.bool.isRequired,
  numberGroup: PropTypes.instanceOf(Object),
  toggleBuyModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Header;
