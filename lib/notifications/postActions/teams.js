import Router from "next/router";

import getPath from "../../../config/url";
import { READ_TEAMS } from "../../../config/ability/constants";
import { checkMemberCan } from "../../../containers/common/can/member";

const assignMessagingChannelsToTeam = ({ auth, resource: team }) => {
  Router.push(
    getPath("teamPath", {
      id: team.id,
      organization_id: auth.organization.attributes.slug
    }).as
  );
};

const afterCreateTeam = ({ auth, resource: team }) => {
  const postActions = {
    actions: [],
    greeting: `Welldone, you have added a new team`
  };
  if (
    checkMemberCan({
      auth,
      record: team,
      actions: [READ_TEAMS]
    })
  ) {
    postActions.actions.push({
      onClick: assignMessagingChannelsToTeam,
      label: "Assign messaging channels to new team"
    });
  }
  return postActions;
};

export { afterCreateTeam };
