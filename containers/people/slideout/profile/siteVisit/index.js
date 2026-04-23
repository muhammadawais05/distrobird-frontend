import PropTypes from "prop-types";
import { useRef, useState } from "react";

import CompanyTab from "./companyTab";
import VisitorTab from "./visitorTab";

const siteVisitsTabs = {
  visitor: "Visitor",
  company: "Company"
};

const SiteVisitBody = ({ auth, data, online, resource, resourceType }) => {
  const [tab, setTab] = useState("visitor");

  const siteVisitsTabMap = useRef({
    visitor: <VisitorTab auth={auth} data={data} online={online} resource={resource} resourceType={resourceType} />,
    company: <CompanyTab auth={auth} data={data} online={online} resource={resource} />
  });

  const onClick = (selectedTab) => setTab(selectedTab);

  return (
    <>
      <div className="user-info-block">
        <div className="button-tab-group is-fullwidth">
          {Object.entries(siteVisitsTabs).map(([tabName, tabLabel]) => (
            <button
              type="button"
              key={tabName}
              onClick={() => onClick(tabName)}
              className={`button-tab ${tabName === tab ? "is-active" : ""}`}
            >
              {tabLabel}
            </button>
          ))}
        </div>
      </div>

      {siteVisitsTabMap.current[tab]}
    </>
  );
};

SiteVisitBody.propTypes = {
  online: PropTypes.bool.isRequired,
  resourceType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  data: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired
};

export default SiteVisitBody;
