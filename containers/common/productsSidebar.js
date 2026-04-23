import PropTypes from "prop-types";

import getPath from "../../config/url";
import { READ_ITEMS, READ_INVOICES, READ_TRANSACTIONS, READ_PAYMENT_FORMS } from "../../config/ability/constants";
import { checkMemberCan } from "./can/member";
import RegularSideBarBox from "../../components/sideBarBoxes/regularSidebarBox";
import CompanyHeaderSideBarBox from "../../components/sideBarBoxes/companyHeaderSidebarBox";

const VIEW_ITEM_ACTIONS = [READ_ITEMS];
const VIEW_INVOICE_ACTIONS = [READ_INVOICES];
const VIEW_TRANSACTION_ACTIONS = [READ_TRANSACTIONS];
const VIEW_PAYMENT_FORM_ACTIONS = [READ_PAYMENT_FORMS];
const VIEW_PRODUCTS_BLOCK = [READ_ITEMS, READ_PAYMENT_FORMS];
const VIEW_TRANSACTIONS_BLOCK = [READ_INVOICES, READ_TRANSACTIONS];

const productsBox = (auth, organizationStat) => {
  const { organization } = auth;
  const { items_count, payment_forms_count } = organizationStat;
  const itemsCount = items_count === undefined ? null : items_count;
  const paymentFormsCount = payment_forms_count === undefined ? null : payment_forms_count;
  const params = { organization_id: organization?.attributes?.slug };
  const blocks = [];
  if (auth.member) {
    if (checkMemberCan({ auth, actions: VIEW_ITEM_ACTIONS })) {
      blocks.push({
        name: "Items",
        count: itemsCount,
        ...getPath("itemsPath", params)
      });
    }
    if (checkMemberCan({ auth, actions: VIEW_PAYMENT_FORM_ACTIONS })) {
      blocks.push({
        name: "Payment forms",
        count: paymentFormsCount,
        ...getPath("paymentFormsPath", params)
      });
    }
    return blocks;
  }
  return [
    {
      name: "Items",
      count: itemsCount,
      ...getPath("itemsPath", params)
    },
    {
      name: "Payment forms",
      count: paymentFormsCount,
      ...getPath("paymentFormsPath", params)
    }
  ];
};

const transactionsBox = (auth, organizationStat) => {
  const { organization } = auth;
  const {
    refunds_count,
    invoices_count,
    transactions_count,
    organization_subscriptions_count,
    pre_authorized_transactions_count
  } = organizationStat;
  const refundsCount = refunds_count === undefined ? null : refunds_count;
  const invoicesCount = invoices_count === undefined ? null : invoices_count;
  const preAuthorizedTransactionsCount =
    pre_authorized_transactions_count === undefined ? null : pre_authorized_transactions_count;
  const organizationSubscriptionsCount =
    organization_subscriptions_count === undefined ? null : organization_subscriptions_count;
  const chargesCount = transactions_count === undefined ? null : transactions_count - refunds_count;
  const params = { organization_id: organization?.attributes?.slug };
  if (auth.member) {
    const blocks = [];
    if (checkMemberCan({ auth, actions: VIEW_TRANSACTION_ACTIONS })) {
      blocks.push(
        {
          name: "Charges",
          count: chargesCount,
          ...getPath("chargesPath", params)
        },
        {
          name: "Subscriptions",
          count: organizationSubscriptionsCount,
          ...getPath("organizationSubscriptionsPath", params)
        },
        {
          name: "Pre-authorized",
          count: preAuthorizedTransactionsCount,
          ...getPath("preAuthorizedPath", params)
        },
        {
          name: "Refunds",
          count: refundsCount,
          ...getPath("refundsPath", params)
        }
      );
    }
    if (checkMemberCan({ auth, actions: VIEW_INVOICE_ACTIONS })) {
      blocks.push({
        name: "Invoices",
        count: invoicesCount,
        ...getPath("invoicesPath", params)
      });
    }
    return blocks;
  }
  return [
    {
      name: "Charges",
      count: chargesCount,
      ...getPath("chargesPath", params)
    },
    {
      name: "Subscriptions",
      count: organizationSubscriptionsCount,
      ...getPath("organizationSubscriptionsPath", params)
    },
    {
      name: "Pre-authorized",
      count: preAuthorizedTransactionsCount,
      ...getPath("preAuthorizedPath", params)
    },
    {
      name: "Refunds",
      count: refundsCount,
      ...getPath("refundsPath", params)
    },
    {
      name: "Invoices",
      count: invoicesCount,
      ...getPath("invoicesPath", params)
    }
  ];
};

const setupBox = (organizationSlug) => {
  const params = { organization_id: organizationSlug };

  return [
    // { name: "Accept Payments", ...getPath("acceptPaymentsPath", params) },
    { name: "Configure SMS payments", href: "" }
  ];
};

const PAYMENT_GUIDE = [{ name: "Payment guide", href: "" }];

const ProductsSidebars = ({ auth, online, organizationStat }) => {
  const canViewProductBlock = auth.member ? checkMemberCan({ auth, actions: VIEW_PRODUCTS_BLOCK, mode: "any" }) : true;
  const canViewTransactionBlock = auth.member
    ? checkMemberCan({ auth, actions: VIEW_TRANSACTIONS_BLOCK, mode: "any" })
    : true;

  return (
    <nav className="sub-sidebar">
      <CompanyHeaderSideBarBox auth={auth} online={online} />
      <div className="menu-links-wrapper">
        {canViewProductBlock && (
          <RegularSideBarBox auth={auth} title="Products" resourceItems={productsBox(auth, organizationStat)} />
        )}
        {canViewTransactionBlock && (
          <RegularSideBarBox auth={auth} title="Transactions" resourceItems={transactionsBox(auth, organizationStat)} />
        )}
        <RegularSideBarBox auth={auth} title="Setup" resourceItems={setupBox(auth.organization?.attributes?.slug)} />
        <RegularSideBarBox auth={auth} resourceItems={PAYMENT_GUIDE} title="" />
      </div>
    </nav>
  );
};

ProductsSidebars.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default ProductsSidebars;
