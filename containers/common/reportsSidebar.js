import PropTypes from "prop-types";

import getPath from "../../config/url";
import { checkMemberCan } from "./can/member";
import { READ_CALL_REPORTS } from "../../config/ability/constants";
import RegularSideBarBox from "../../components/sideBarBoxes/regularSidebarBox";
import CompanyHeaderSideBarBox from "../../components/sideBarBoxes/companyHeaderSidebarBox";

const REPORTS_BLOCK_ACTIONS = [READ_CALL_REPORTS];

const ReportsSidebars = ({ auth, online }) => {
  const canViewReportsBlock = auth.member
    ? checkMemberCan({ auth, actions: REPORTS_BLOCK_ACTIONS })
    : true;
  const currentReports = () => {
    const orgParams = {
      organization_id: auth.organization?.attributes?.slug
    };

    return [
      {
        name: "Calls",
        ...getPath("callReportsPath", orgParams)
      }
    ];
  };

  const comingSoon = () => {
    return [
      { name: "Email" },
      { name: "SMS" },
      { name: "Tasks" },
      { name: "Team" },
      { name: "Tags" },
      { name: "SLA metrics" }
    ];
  };

  return (
    <nav className="sub-sidebar">
      {/** for subnav head */}
      <CompanyHeaderSideBarBox auth={auth} online={online} />
      <div className="menu-links-wrapper">
        {canViewReportsBlock && (
          <RegularSideBarBox
            auth={auth}
            title="Reports"
            resourceItems={currentReports()}
          />
        )}

        <RegularSideBarBox
          auth={auth}
          title="Coming soon"
          resourceItems={comingSoon()}
        />
      </div>
    </nav>
  );
};

ReportsSidebars.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default ReportsSidebars;
