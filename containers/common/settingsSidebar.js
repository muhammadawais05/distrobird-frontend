import PropTypes from "prop-types";

import getPath from "../../config/url";
import {
  READ_STATUS,
  READ_NUMBERS,
  CREATE_STATUS,
  DELETE_STATUS,
  EDIT_INTEGRATION,
  EDIT_ORGANIZATION,
  READ_SITE_WIDGETS,
  CREATE_INTEGRATION,
  DELETE_INTEGRATION,
  READ_NUMBER_GROUPS,
  VIEW_BILLING_DETAILS
} from "../../config/ability/constants";
import { checkMemberCan } from "./can/member";
import { orgVocab } from "../../lib/resourceUtil/organization";
import RegularSideBarBox from "../../components/sideBarBoxes/regularSidebarBox";
import CompanyHeaderSideBarBox from "../../components/sideBarBoxes/companyHeaderSidebarBox";

const VIEW_NUMBERS_ACTIONS = [READ_NUMBERS];
const READ_WIDGETS_ACTIONS = [READ_SITE_WIDGETS];
const VIEW_BILLING_ACTIONS = [VIEW_BILLING_DETAILS];
const VIEW_NUMBER_GROUPS_ACTIONS = [READ_NUMBER_GROUPS];
const VIEW_NUMBERS_BOX_ACTIONS = [READ_NUMBERS, READ_NUMBER_GROUPS];
const VIEW_INTEGRATIONS_ACTIONS = [EDIT_INTEGRATION, CREATE_INTEGRATION, DELETE_INTEGRATION];
const VIEW_ORG_SETTINGS_ACTIONS = [EDIT_ORGANIZATION, READ_STATUS, CREATE_STATUS, DELETE_STATUS];

const generalBox = (auth, params) => {
  const blocks = [
    {
      name: "Your Profile",
      ...getPath("showMemberPath", params)
    }
  ];
  if (checkMemberCan({ auth, actions: VIEW_ORG_SETTINGS_ACTIONS })) {
    blocks.push({
      name: "Org Settings",
      ...getPath("organizationSettingsPath", params)
    });
  }
  // blocks.push({ name: "Notification", href: "" });
  if (checkMemberCan({ auth, actions: READ_WIDGETS_ACTIONS })) {
    blocks.push({
      name: "Widgets",
      ...getPath("siteWidgetIndexPath", params)
    });
  }
  if (checkMemberCan({ auth, mode: "any", actions: VIEW_INTEGRATIONS_ACTIONS })) {
    blocks.push({
      name: "Integrations",
      ...getPath("integrationsPath", params)
    });
  }

  return blocks;
};

const phoneNumbers = (auth, params) => {
  if (auth.member) {
    const blocks = [];
    if (
      checkMemberCan({
        auth,
        actions: VIEW_NUMBERS_ACTIONS
      })
    ) {
      blocks.push({ name: "Numbers", ...getPath("numbersPath", params) });
    }
    if (
      checkMemberCan({
        auth,
        actions: VIEW_NUMBER_GROUPS_ACTIONS
      })
    ) {
      blocks.push({
        name: "Number Groups",
        ...getPath("numberGroupsPath", params)
      });
    }
    if (
      checkMemberCan({
        auth,
        actions: VIEW_NUMBERS_ACTIONS
      })
    ) {
      blocks.push({
        name: "Verified Numbers",
        ...getPath("verifiedNumbersPath", params)
      });
    }
    return blocks;
  }
  return [
    { name: "Numbers", ...getPath("numbersPath", params) },
    { name: "Number Groups", ...getPath("numberGroupsPath", params) },
    { name: "Verified Numbers", ...getPath("verifiedNumbersPath", params) }
  ];
};

const usersBox = (params) => [
  { name: "Teams", ...getPath("teamsPath", params) },
  { name: "Roles & Permissions", ...getPath("rolesPath", params) }
];

const billing = (auth, params) => {
  if (auth.member) {
    const blocks = [];
    if (
      checkMemberCan({
        auth,
        actions: VIEW_BILLING_ACTIONS
      })
    ) {
      blocks.push({
        name: "Plans & Billing",
        ...getPath("billingPath", params)
      });
      // blocks.push({
      //   name: "Account Balance",
      //   href: ""
      // });
      // blocks.push({
      //   name: "Accept Payments",
      //   ...getPath("acceptPaymentsPath", params)
      // });
    }
    return blocks;
  }
  return [
    { name: "Plans & Billing", ...getPath("billingPath", params) }
    // { name: "Accept Payments", ...getPath("acceptPaymentsPath", params) }
  ];
};

const yourData = (auth, params) => [
  { name: "Merge Variables", ...getPath("mergeVariablesPath", params) },
  { name: "DNC List", ...getPath("dncPath", params) },
  { name: "Import History", ...getPath("dataUploadsPath", params) },
  { name: "Tags", ...getPath("tagsPath", params) }
  // { name: `Delete ${orgVocab(auth).contacts}`, href: "" }
];

const superAdmin = (params) => [
  { name: "Dashboard", ...getPath("adminDashboardPath", params) },
  { name: "Coupons", ...getPath("couponsPath", params) }
  // { name: "Partners", ...getPath("adminPartnersPath", params) }
];

const RenderSidebars = ({ auth, online }) => {
  const params = {
    organization_id: auth.organization?.attributes?.slug,
    id: auth.member?.id
  };
  const isAdmin = auth.user?.attributes?.role === "admin";

  const canViewNumbersBlock = auth.member
    ? checkMemberCan({ auth, actions: VIEW_NUMBERS_BOX_ACTIONS, mode: "any" })
    : true;

  return (
    <nav className="sub-sidebar">
      <CompanyHeaderSideBarBox auth={auth} online={online} />
      <div className="menu-links-wrapper">
        <RegularSideBarBox auth={auth} title="General" resourceItems={generalBox(auth, params)} />
        {canViewNumbersBlock && (
          <RegularSideBarBox auth={auth} title="Phone Numbers" resourceItems={phoneNumbers(auth, params)} />
        )}
        <RegularSideBarBox auth={auth} title="Users" resourceItems={usersBox(params)} />
        <RegularSideBarBox auth={auth} title="Billing & Payments" resourceItems={billing(auth, params)} />
        <RegularSideBarBox auth={auth} title="Your Data" isAdmin={isAdmin} resourceItems={yourData(auth, params)} />
        {isAdmin && (
          <RegularSideBarBox auth={auth} isAdmin={false} title="Super Admin" resourceItems={superAdmin(params)} />
        )}
      </div>
    </nav>
  );
};

RenderSidebars.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default RenderSidebars;
