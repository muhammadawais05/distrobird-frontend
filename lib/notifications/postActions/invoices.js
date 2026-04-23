import Router from "next/router";

import getPath from "../../../config/url";
import { checkMemberCan } from "../../../containers/common/can/member";
import { READ_TRANSACTIONS } from "../../../config/ability/constants";

const navToCharges = ({ auth }) => {
  Router.push(
    getPath("chargesPath", {
      organization_id: auth.organization.attributes.slug
    }).as
  );
};

const previewInvoice = ({ resource }) => {
  window.open(`/pay/${resource.attributes.uid}?preview=true`, "_blank", "noopener,noreferrer");
};

const afterCreateInvoice = ({ auth }) => {
  const postActions = {
    actions: [
      {
        onClick: previewInvoice,
        label: "Preview your invoice"
      }
    ],
    greeting: "Great job, you just created an invoice"
  };
  if (checkMemberCan({ auth, actions: [READ_TRANSACTIONS] })) {
    postActions.actions.push({
      onClick: navToCharges,
      label: "Charge a customer"
    });
    postActions.actions.push({
      onClick: navToCharges,
      label: "See all transactions"
    });
  }
  return postActions;
};

export { afterCreateInvoice };
