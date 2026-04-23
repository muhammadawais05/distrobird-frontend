import PropTypes from "prop-types";
import { useRef, useCallback, useState, useEffect } from "react";

import Header from "./header";
import LiveStats from "./live";
// import Image from "../../../components/image";
import { doNothing } from "../../../lib/object";
import DistroTabs from "../../../components/distroTabs";
// import commingSoonImage from "../../../public/images/coming-soon.svg";
import { READ_CALL_REPORTS } from "../../../config/ability/constants";
import { checkMemberCan } from "../../common/can/member";

const actions = [READ_CALL_REPORTS];
const tabsObject = { dashboard: 0, live: 1, daily: 2, team: 3, agent: 4 };

const CallReports = ({ auth, online }) => {
  const canRead = checkMemberCan({ auth, actions });

  const refresh = useRef(doNothing);
  const tabIndexSetter = useRef();
  const [currentTab, setCurrentTab] = useState();

  const setRefresh = useCallback((fn) => {
    refresh.current = fn;
  }, []);

  const onTabSelect = useCallback((tab) => {
    setCurrentTab(tab);
  }, []);

  const setTabIndexSetter = useCallback((fn) => {
    tabIndexSetter.current = fn;
  }, []);

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        panel: <></>,
        disabled: true,
        title: (
          <a className="upgrade-dropdown disabled">
            <span>Dashboard</span>
            <div className="upgrade-container">
              {/* <Image src={commingSoonImage} alt="" /> */}
              <div className="upgrade-dropdown-content bottom left">
                <div className="upgrade-dropdown-body">
                  <h3>Coming soon</h3>
                </div>
              </div>
            </div>
          </a>
        )
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Live Calls</a>,
        panel: <LiveStats auth={auth} online={online} canRead={canRead} setRefresh={setRefresh} />
      },
      {
        tabIndex: 2,
        panel: <></>,
        disabled: true,
        title: (
          <a className="upgrade-dropdown disabled">
            <span>Daily Stats</span>
            <div className="upgrade-container">
              {/* <Image src={commingSoonImage} alt="" /> */}
              <div className="upgrade-dropdown-content bottom left">
                <div className="upgrade-dropdown-body">
                  <h3>Coming soon</h3>
                </div>
              </div>
            </div>
          </a>
        )
      },
      {
        tabIndex: 3,
        panel: <></>,
        disabled: true,
        title: (
          <a className="upgrade-dropdown disabled">
            <span>Team Stats</span>
            <div className="upgrade-container">
              {/* <Image src={commingSoonImage} alt="" /> */}
              <div className="upgrade-dropdown-content bottom left">
                <div className="upgrade-dropdown-body">
                  <h3>Coming soon</h3>
                </div>
              </div>
            </div>
          </a>
        )
      },
      {
        tabIndex: 4,
        panel: <></>,
        disabled: true,
        title: (
          <a className="upgrade-dropdown disabled">
            <span>Agent Stats</span>
            <div className="upgrade-container">
              {/* <Image src={commingSoonImage} alt="" /> */}
              <div className="upgrade-dropdown-content bottom left">
                <div className="upgrade-dropdown-body">
                  <h3>Coming soon</h3>
                </div>
              </div>
            </div>
          </a>
        )
      }
    ];
  }, [auth, online, canRead, setRefresh]);

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  //   TODO: Remove when other tabs are ready
  useEffect(() => {
    if (currentTab !== "live") {
      tabIndexSetter.current(tabsObject.live);
    }
  }, [currentTab]);

  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} online={online} refresh={refresh.current} />
      <section className="dashboard-body">
        <DistroTabs
          tabs={tabs}
          tabsObject={tabsObject}
          onTabSelect={onTabSelect}
          pathName="callReportsPath"
          selectedTabClassName="active"
          tabClassName="custom-tab-item"
          tabListClassName="custom-tabs"
          setTabIndexSetter={setTabIndexSetter}
          tabsClassName="tab-content-wrapper is-opened"
          tabListWrapperClassName="custom-tab-container bt-space custom-tabs top-sp"
        />
      </section>
    </section>
  );
};

CallReports.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default CallReports;
