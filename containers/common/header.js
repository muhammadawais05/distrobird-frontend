import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useEffect } from "react";

import Image from "../../components/image";
import { updateTasks } from "../../actions/tasks";
import taskImage from "../../public/images/task.svg";
import SuspenseComponent from "../../components/suspense";
import Dropdown from "../../components/dropdowns/dropdown";
import { doNothing, isEnterKeyEvent } from "../../lib/object";
import dialPadIconImage from "../../public/images/dial-pad-icon.svg";
import LineSkeleton from "../../components/skeletons/common/line";
import DialerDropDown from "../calls/outBoundCalls/dialerDropDown";

// TODO remove this after UI updates
const Component = ({ auth, title, online, withSubNav, updateTasks, leftComponent, currentCallData }) => {
  const showDropdown = useRef();
  const toggleDropdown = useRef();

  const openTaskSlideOut = () =>
    updateTasks({
      showTaskIndex: true,
      showCreateModal: false,
      taskFormDefaultData: {},
      createOrDuplicate: "create"
    });

  useEffect(() => {
    if (Object.keys(currentCallData || {}).length && showDropdown.current) toggleDropdown.current?.();
  }, [currentCallData]);

  const renderTitle = () => (
    <p className="subtitle">
      <span className="section-title">{title}</span>
    </p>
  );

  return (
    <section className={`dashboard-nav${withSubNav ? " with-sub-nav" : ""}`}>
      <div className="level">
        <div className="level-left">
          <div className="level-item">{leftComponent ? leftComponent() : renderTitle()}</div>
        </div>

        <div className="level-right">
          <SuspenseComponent
            auth={auth}
            skeleton={() => <LineSkeleton height={25} width={40} />}
            component={() => (
              <div
                tabIndex="0"
                role="button"
                data-tip="Tasks"
                onClick={openTaskSlideOut}
                onKeyUp={(e) => isEnterKeyEvent(e) && openTaskSlideOut()}
                className="level-item header-icon-wrapper qtip tip-bottom"
              >
                <Image alt="task icon" className="header-icon" src={taskImage} />
              </div>
            )}
          />
          <div className="level-item">
            <div className="dropdown">
              <SuspenseComponent
                auth={auth}
                skeleton={() => <LineSkeleton height={25} width={40} />}
                component={() => (
                  <Dropdown
                    Trigger={({ open, onClick }) => {
                      showDropdown.current = open;
                      toggleDropdown.current = onClick;
                      return (
                        <div
                          tabIndex="0"
                          role="button"
                          data-tip="Calls"
                          aria-haspopup="true"
                          onKeyUp={currentCallData ? doNothing : (e) => isEnterKeyEvent(e) && onClick()}
                          onClick={currentCallData ? doNothing : onClick}
                          className="dropdown-trigger header-icon-wrapper qtip tip-bottom"
                        >
                          <Image alt="dial icon" className="header-icon" src={dialPadIconImage} />
                        </div>
                      );
                    }}
                    Child={() => <DialerDropDown online={online} />}
                  />
                )}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

Component.defaultProps = {
  title: "",
  withSubNav: false,
  leftComponent: undefined,
  currentCallData: undefined
};

Component.propTypes = {
  title: PropTypes.string,
  withSubNav: PropTypes.bool,
  leftComponent: PropTypes.func,
  online: PropTypes.bool.isRequired,
  updateTasks: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  currentCallData: PropTypes.instanceOf(Object)
};

const mapStateToProps = ({ call: { currentCallData } }) => ({
  currentCallData
});

export default connect(mapStateToProps, { updateTasks })(Component);
