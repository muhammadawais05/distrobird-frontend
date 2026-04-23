import Router from "next/router";

import getPath from "../../../config/url";

const seePendingInvitations = ({ auth }) => {
  Router.push(
    `${
      getPath("teamsPath", {
        organization_id: auth.organization.attributes.slug
      }).as
    }#tab=invites`
  );
};

const afterInviteMember = () => {
  const postActions = {
    actions: [
      {
        onClick: seePendingInvitations,
        label: `See pending invitations`
      }
    ],
    greeting: `Good job, you have sent invitations to your teammates`
  };
  return postActions;
};

export { afterInviteMember };
