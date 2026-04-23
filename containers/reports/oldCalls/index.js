import PropTypes from "prop-types";
import { withRouter } from "next/router";
import { useState, useEffect } from "react";

import Dashboard from "./dashboard";
import Header from "../../common/header";
import getPath from "../../../config/url";
import LiveConferences from "./liveConferences";
import TeamConferences from "./teamConferences";
import DailyConferences from "./dailyConferences";
import MemberConferences from "./memberConfrences";
import { checkMemberCan } from "../../common/can/member";
import { getFragmentsFromPath, routeToFragment } from "../../../lib/object";
import { READ_CALL_REPORTS } from "../../../config/ability/constants";

const READ_ACTIONS = [READ_CALL_REPORTS];

const tabsObject = {
  dashboard: Dashboard,
  live: LiveConferences,
  teams: TeamConferences,
  daily: DailyConferences,
  agents: MemberConferences
};
const tabKeys = ["dashboard", "live", "daily", "teams", "agents"];
const tabs = [
  "Dashboard",
  "Live calls",
  "Daily Stats",
  "Team Stats",
  "Agent Stats"
];

// TODO update to distroTabs

const CallReports = ({ auth, online, router }) => {
  const { tab } = getFragmentsFromPath(router.asPath);

  const [currentTab, setCurrentTab] = useState(
    tabsObject[tab] ? tab : tabKeys[0]
  );

  useEffect(() => {
    setCurrentTab(tabsObject[tab] ? tab : tabKeys[0]);
  }, [tab]);

  const navToTab = (idx) => {
    const selectedTab = tabKeys[idx];
    const { href } = getPath("callReportsPath");
    routeToFragment(href, { tab: selectedTab });
  };

  const canViewReports = checkMemberCan({ auth, actions: READ_ACTIONS });

  const renderNav = () => {
    return (
      <section className="dashboard-sub-nav">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <div className="tabs">
                <ul>
                  {tabs.map((tab, index) => (
                    <li
                      key={tab}
                      onClick={() => navToTab(index)}
                      className={
                        tabKeys[index] === currentTab ? "is-active" : ""
                      }
                    >
                      <a>{tab}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };

  const Tab = tabsObject[currentTab];

  return (
    <section className="dashboard-wrapper">
      <Header title="Call Reports" auth={auth} online={online} />
      <section className="dashboard-body">
        {renderNav()}
        <Tab auth={auth} online={online} canViewReports={canViewReports} />
      </section>
    </section>
  );
};

CallReports.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired
};

export default withRouter(CallReports);
