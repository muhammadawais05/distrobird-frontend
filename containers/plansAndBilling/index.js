import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Partner from "./partner";
import General from "./general";
import Rreports from "./reports";
import Requests from "./requests";
import Invoices from "./invoices";
import BillingHeader from "./header";
import getPath from "../../config/url";
import BillingEvents from "./billingEvents";
import ProductsAndAddons from "./productsAndAddons";
import DistroTabs from "../../components/distroTabs";
import { checkMemberCan } from "../common/can/member";
import { useWithSWR } from "../../components/swr/withSWR";
import getBillingInvoices from "../../actions/billingInvoices/getBillingInvoices";
import { EDIT_BILLING_DETAILS, VIEW_BILLING_DETAILS } from "../../config/ability/constants";

const VIEW_ACTIONS = [VIEW_BILLING_DETAILS];
const EDIT_ACTIONS = [EDIT_BILLING_DETAILS];

const tabsObject = {
  general: 0,
  products: 1,
  invoices: 2,
  usage: 3,
  partner: 4,
  requests: 5
};

const Billing = ({ auth, online, organizationStat, getBillingInvoices }) => {
  const canView = checkMemberCan({ auth, actions: VIEW_ACTIONS });
  const canEdit = checkMemberCan({ auth, actions: EDIT_ACTIONS });

  const lastBillingInvoiceParams = useRef({
    filter_by: "last_billing_invoice"
  });

  const fetchOn = () => canView;

  const lastBillingInvoiceUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("billingInvoicesPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const { data: lastBillingInvoiceData } = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: getBillingInvoices,
    baseUrl: lastBillingInvoiceUrl,
    params: lastBillingInvoiceParams.current
  });

  const renderGeneral = useCallback(
    () => <General auth={auth} online={online} canView={canView} canEdit={canEdit} />,
    [auth, canEdit, canView, online]
  );

  const renderProductsAndAddons = useCallback(
    () => <ProductsAndAddons auth={auth} online={online} canView={canView} organizationStat={organizationStat} />,
    [auth, canView, online, organizationStat]
  );

  const renderInvoices = useCallback(
    () => <Invoices auth={auth} online={online} canView={canView} />,
    [auth, canView, online]
  );

  const renderBillingEvents = useCallback(
    () => <BillingEvents auth={auth} online={online} canView={canView} />,
    [auth, canView, online]
  );

  const renderPartner = useCallback(
    () => <Partner auth={auth} online={online} canView={canView} />,
    [auth, canView, online]
  );

  const renderRequests = useCallback(
    () => <Requests auth={auth} online={online} canView={canView} />,
    [auth, canView, online]
  );

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>General</a>,
        panel: renderGeneral()
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Products & add-ons</a>,
        panel: renderProductsAndAddons()
      },
      {
        tabIndex: 2,
        disabled: false,
        title: <a>Invoices</a>,
        panel: renderInvoices()
      },
      {
        tabIndex: 3,
        disabled: false,
        title: <a>Usage</a>,
        panel: renderBillingEvents()
      },
      {
        tabIndex: 4,
        disabled: false,
        panel: renderPartner(),
        title: <a>White-label information</a>
      },
      {
        tabIndex: 5,
        disabled: false,
        title: <a>Requests</a>,
        panel: renderRequests()
      }
    ];
  }, [renderPartner, renderGeneral, renderInvoices, renderRequests, renderBillingEvents, renderProductsAndAddons]);

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  return (
    <section className="dashboard-wrapper">
      <BillingHeader auth={auth} online={online} canEdit={canEdit} />
      <section className="dashboard-body">
        <section className="team-settings tab-content-wrapper is-opened">
          <section className="team-settings-wrapper non-scrollable has-report">
            <Rreports auth={auth} organizationStat={organizationStat} lastBillingInvoiceData={lastBillingInvoiceData} />
            <br />
            <DistroTabs
              tabs={tabs}
              pathName="billingPath"
              tabsObject={tabsObject}
              selectedTabClassName="active"
              tabClassName="custom-tab-item"
              tabListClassName="custom-tabs"
              tabListWrapperClassName="custom-tab-container rm-mg bt-space"
              tabsClassName="team-settings tab-content-wrapper no-scroll top-sp is-opened"
            />
          </section>
        </section>
      </section>
    </section>
  );
};

Billing.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getBillingInvoices: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getBillingInvoices })(Billing);
