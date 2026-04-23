import Router from "next/router";

import getPath from "../../../config/url";
import { CREATE_NUMBERS } from "../../../config/ability/constants";
import { checkMemberCan } from "../../../containers/common/can/member";

const buyNumbersForGroup = ({ auth, resource }) => {
  Router.push(
    getPath("showNumberGroupPath", {
      id: resource.id,
      organization_id: auth.organization.attributes.slug
    }).as
  );
};

const afterCreateNumberGroup = ({ auth }) => {
  const postActions = {
    actions: [],
    greeting: "Welldone, you just created a number group"
  };
  if (checkMemberCan({ auth, actions: [CREATE_NUMBERS] })) {
    postActions.actions.push({
      onClick: buyNumbersForGroup,
      label: "Buy numbers into new group"
    });
  }
  return postActions;
};

export { afterCreateNumberGroup };
