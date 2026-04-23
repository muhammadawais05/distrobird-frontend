import Router from "next/router";

import getPath from "../../../config/url";
import { checkMemberCan } from "../../../containers/common/can/member";
import { READ_TRANSACTIONS, READ_PAYMENT_FORMS } from "../../../config/ability/constants";

const navToPaymentForms = ({ auth }) => {
  Router.push(
    getPath("paymentFormsPath", {
      organization_id: auth.organization.attributes.slug
    }).as
  );
};

const navToCharges = ({ auth }) => {
  Router.push(
    getPath("chargesPath", {
      organization_id: auth.organization.attributes.slug
    }).as
  );
};

const afterCreateItem = ({ auth }) => {
  const postActions = {
    actions: [],
    greeting: "Great job, you just created an item"
  };
  if (checkMemberCan({ auth, actions: [READ_PAYMENT_FORMS] })) {
    postActions.actions.push({
      onClick: navToPaymentForms,
      label: "Add item to a payment form"
    });
  }
  if (checkMemberCan({ auth, actions: [READ_TRANSACTIONS] })) {
    postActions.actions.push({
      onClick: navToCharges,
      label: "Charge a customer for this item"
    });
  }
  return postActions;
};

export { afterCreateItem };
