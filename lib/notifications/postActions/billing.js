import Router from "next/router";

import getPath from "../../../config/url";
import { READ_CAMPAIGNS } from "../../../config/ability/constants";
import { checkMemberCan } from "../../../containers/common/can/member";

const navToProducts = ({ auth }) => {
  Router.push(
    `${
      getPath("billingPath", {
        organization_id: auth.organization.attributes.slug
      }).as
    }#tab=products`
  );
};

const afterUpgradeModal = ({ auth }) => {
  const postActions = {
    actions: [],
    greeting: "Welldone, you now have licenses to assign"
  };
  if (checkMemberCan({ auth, actions: [READ_CAMPAIGNS] })) {
    postActions.actions.push({
      onClick: navToProducts,
      label: "Assign licenses"
    });
  }
  return postActions;
};

export { afterUpgradeModal };
