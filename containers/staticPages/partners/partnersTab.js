import { useState } from "react";

import StartupPartners from "./startupPartners";
import ImplementationPartners from "./implementationPartners";

const tabContents = {
  one: StartupPartners,
  two: ImplementationPartners
};
const tabs = ["Startup & Ecosystem Partners", "Implementation Partners"];
const tabContentKeys = Object.keys(tabContents);

const PartnersTab = () => {
  const [currentTab, setCurrentTab] = useState(tabContentKeys[0]);
  const Tab = tabContents[currentTab];

  const setTab = (index) => setCurrentTab(tabContentKeys[index]);

  return (
    <>
      <div className="partners-tab">
        <div className="tabs is-centered">
          <ul>
            {tabs.map((tab, index) => (
              <li
                key={index}
                onClick={() => setTab(index)}
                className={
                  tabContentKeys[index] === currentTab ? "is-active" : ""
                }
              >
                <a>{tab}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Tab />
    </>
  );
};

export default PartnersTab;
