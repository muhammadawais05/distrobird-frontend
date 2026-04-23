import PropTypes from "prop-types";

import getPath from "../../config/url";
import { checkMemberCan } from "./can/member";
import RegularSideBarBox from "../../components/sideBarBoxes/regularSidebarBox";
import CompanyHeaderSideBarBox from "../../components/sideBarBoxes/companyHeaderSidebarBox";
import { READ_CALL_DISPOSITIONS, READ_CALL_PURPOSES } from "../../config/ability/constants";

const VIEW_CALL_PURPOSES_ACTIONS = [READ_CALL_PURPOSES];
const VIEW_CALL_DISPOSITION_ACTIONS = [READ_CALL_DISPOSITIONS];

const CallsSidebars = ({ auth, online }) => {
  const callHistory = () => {
    const params = {
      organization_id: auth.organization?.attributes?.slug
    };

    const reports = {
      name: "Call Reports",
      ...getPath("callReportsPath", params)
    };
    reports.as += "#tab=live";

    return [
      {
        name: "Inbound Calls",
        ...getPath("inboundCallsPath", params)
      },
      {
        name: "Outbound Calls",
        ...getPath("outboundCallsPath", params)
      }
    ];
  };

  const dispositions = (auth) => {
    const params = {
      organization_id: auth.organization?.attributes?.slug
    };

    if (auth.member) {
      const blocks = [];
      if (
        checkMemberCan({
          auth,
          actions: VIEW_CALL_DISPOSITION_ACTIONS
        })
      ) {
        blocks.push({
          name: "Disposition Codes",
          ...getPath("callDispositionsPath", params)
        });
      }
      if (
        checkMemberCan({
          auth,
          actions: VIEW_CALL_PURPOSES_ACTIONS
        })
      ) {
        blocks.push({
          name: "Call Purposes",
          ...getPath("callPurposesPath", params)
        });
      }
      return blocks;
    }
    return [
      { name: "Disposition Codes", ...getPath("callDispositionsPath", params) },
      { name: "Call Purposes", ...getPath("callPurposesPath", params) }
    ];
  };

  const reports = () => {
    const params = {
      organization_id: auth.organization?.attributes?.slug
    };

    const reports = {
      name: "Call Reports",
      ...getPath("callReportsPath", params)
    };
    reports.as += "#tab=live";

    return [{ ...reports }];
  };

  return (
    <nav className="sub-sidebar">
      {/** for subnav head */}
      <CompanyHeaderSideBarBox auth={auth} online={online} />
      <div className="menu-links-wrapper">
        <RegularSideBarBox auth={auth} title="Call history" resourceItems={callHistory()} />
        <RegularSideBarBox auth={auth} title="Dispositions" resourceItems={dispositions(auth)} />
        <RegularSideBarBox auth={auth} title="Reports" resourceItems={reports()} />
      </div>
    </nav>
  );
};

CallsSidebars.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default CallsSidebars;
