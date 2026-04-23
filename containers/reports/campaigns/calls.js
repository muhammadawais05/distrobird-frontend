import PropTypes from "prop-types";
import { useState } from "react";

import Audiences from "./audiences";
import Dashboard from "./dashboard";
import Header from "../../common/header";

const COMPONENTS = {
  audience: Audiences,
  dashboard: Dashboard
};

const calls = ({ auth, type, online }) => {
  const [currentTab, setCurrentTab] = useState("dashboard");

  const Component = COMPONENTS[currentTab];
  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} online={online} title="Campaign Reports" />
      <section className="dashboard-body">
        <section className="dashboard-sub-nav">
          <div className="level">
            <div className="level-left">
              <div className="level-item">
                <div className="tabs">
                  <ul>
                    <li
                      data-tab="1"
                      className={currentTab === "dashboard" ? "is-active" : ""}
                    >
                      <a onClick={() => setCurrentTab("dashboard")}>Stats</a>
                    </li>
                    <li
                      data-tab="2"
                      className={currentTab === "audience" ? "is-active" : ""}
                    >
                      <a onClick={() => setCurrentTab("audience")}>Audience</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Component auth={auth} type={type} online={online} />
      </section>
    </section>
  );
};

calls.propTypes = {
  type: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default calls;
