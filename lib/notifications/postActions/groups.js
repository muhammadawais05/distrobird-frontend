import Router from "next/router";

import getPath from "../../../config/url";
import { READ_CAMPAIGNS } from "../../../config/ability/constants";
import { checkMemberCan } from "../../../containers/common/can/member";

const addGroupToCampaign = ({ auth, resource: team }) => {
  Router.push(
    getPath("automationsPath", {
      id: team.id,
      organization_id: auth.organization.attributes.slug
    }).as
  );
};

const afterCreateGroup = ({ auth }) => {
  const postActions = {
    actions: [],
    greeting: `Welldone, you have added a new group`
  };
  if (checkMemberCan({ auth, actions: [READ_CAMPAIGNS] })) {
    postActions.actions.push({
      onClick: addGroupToCampaign,
      label: "Add group to a campaign"
    });
  }
  return postActions;
};

export { afterCreateGroup };
