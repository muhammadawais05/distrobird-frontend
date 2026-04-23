import Router from "next/router";

import getPath from "../../../config/url";
import { checkMemberCan } from "../../../containers/common/can/member";
import { READ_CAMPAIGNS } from "../../../config/ability/constants";

const addGroupToCampaign = ({ auth, resource: team }) => {
  Router.push(
    getPath("automationsPath", {
      id: team.id,
      organization_id: auth.organization.attributes.slug
    }).as
  );
};

const afterCreateSegment = ({ auth }) => {
  const postActions = {
    actions: [],
    greeting: `Welldone, you have added a new segment`
  };
  if (checkMemberCan({ auth, actions: [READ_CAMPAIGNS] })) {
    postActions.actions.push({
      onClick: addGroupToCampaign,
      label: "Add segment to a campaign"
    });
  }
  return postActions;
};

export { afterCreateSegment };
