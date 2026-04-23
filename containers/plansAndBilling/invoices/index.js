import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useCallback } from "react";

import getPath from "../../../config/url";
import EmptyState from "../../../components/empty";
import { numberWithCommas } from "../../../lib/number";
import { formatTableDate } from "../../../lib/dateUtil";
import useAppName from "../../../components/hooks/useAppName";
import Dropdown from "../../../components/dropdowns/dropdown";
import useWithSwrPages from "../../../components/swr/withSwrPages";
import GroupedTable from "../../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../../components/skeletons/table/regularTable";
import { capitalize, tableRowHeight, downloadDataToFile } from "../../../lib/object";
import getBillingInvoices from "../../../actions/billingInvoices/getBillingInvoices";
import downloadBillingInvoicePdf from "../../../actions/billingInvoices/downloadBillingInvoicePdf";

const Invoices = ({ auth, online, canView, getBillingInvoices, downloadBillingInvoicePdf }) => {
  const appName = useAppName();

  const infiniteLoaderRef = useRef();

  const fetchOn = () => canView;

  const billingInvoicesUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("billingInvoicesPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id]);

  const { data, isLoadingMore, loadMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    fetchOn,
    resource: "billing_invoice",
    fetcher: getBillingInvoices,
    baseUrl: billingInvoicesUrl
  });

  const renderSkeleton = useCallback((rows = 5) => <RegularTableSkeleton rows={rows} columns={5} />, []);

  const billingInvoiceids = useMemo(() => Object.keys(data?.billing_invoice || {}).reverse(), [data?.billing_invoice]);

  const groupCounts = useMemo(() => {
    return billingInvoiceids.length ? [billingInvoiceids.length] : [];
  }, [billingInvoiceids.length]);

  const renderEmptyState = () => <EmptyState type="billing-invoice" />;

  const renderBillingInvoicesHeader = () => (
    <div className="table-header">
      <div className="table-row">
        <div className="table-cell is-long">Invoice ID</div>
        <div className="table-cell">Amount</div>
        <div className="table-cell">Type</div>
        <div className="table-cell">Status</div>
        <div className="table-cell">Due date</div>
      </div>
    </div>
  );

  const downloadPdf = (billingInvoice) => {
    const {
      id,
      attributes: { number }
    } = billingInvoice;
    downloadBillingInvoicePdf(id).then((response) => {
      downloadDataToFile(response, `${number}.pdf`);
    });
  };

  const renderBillingInvoiceRow = (index) => {
    const billingInvoice = data.current.billing_invoice[billingInvoiceids.current[index]];
    const {
      attributes: { number, amount, status, created_st: createdAt, billing_type: billingType }
    } = billingInvoice;

    return (
      <div className="table-row">
        <div className="table-cell has-btn is-long">
          <span>{number}</span>
          <div className="dropdown">
            <Dropdown
              Child={({ closeDropdown }) => (
                <div className="dropdown-content">
                  <a className="dropdown-item" onClick={() => downloadPdf(billingInvoice)}>
                    Download invoice
                  </a>
                  {billingType === "post_paid" ? <a className="dropdown-item">Pay invoice</a> : null}
                </div>
              )}
              contentWrapperClassName="dropdown-menu is-opened"
              Trigger={({ onClick }) => (
                <a onClick={onClick} className="table-button">
                  <svg width="4" fill="none" height="18" viewBox="0 0 4 18" xmlns="http://www.w3.org/2000/svg">
                    <path
                      stroke="#999999"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M1 9C1 9.55228 1.44772 10 2 10C2.55228 10 3 9.55228 3 9C3 8.44772 2.55228 8 2 8C1.44772 8 1 8.44772 1 9Z"
                    />
                    <path
                      stroke="#999999"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M1 16C1 16.5523 1.44772 17 2 17C2.55228 17 3 16.5523 3 16C3 15.4477 2.55228 15 2 15C1.44772 15 1 15.4477 1 16Z"
                    />
                    <path
                      stroke="#999999"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M1 2C1 2.55228 1.44772 3 2 3C2.55228 3 3 2.55228 3 2C3 1.44772 2.55228 1 2 1C1.44772 1 1 1.44772 1 2Z"
                    />
                  </svg>
                </a>
              )}
            />
          </div>
        </div>
        <div className="table-cell">{numberWithCommas(amount / 100.0)}</div>
        <div className="table-cell">{capitalize(billingType).split("_").join(" ")}</div>
        <div className="table-cell">
          <span className="table-label">{capitalize(status)}</span>
        </div>
        <div className="table-cell">{formatTableDate(createdAt)}</div>
      </div>
    );
  };

  return (
    <div className="billing-content-wrapper">
      <div>
        <div className="table-options-wrapper">
          <div className="table-options-group level has-text">
            <div className="level-left filters-section delete-contacts has-text">
              <div className="level-item">
                <p className="filter-text">{`View and attend to your invoices from ${appName}`}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="table-wrapper no-gutters">
          <div style={{ height: "50vh" }} className="table auto-h no-checkboxes is-fullwidth is-hoverable">
            <div className="table-body">
              <GroupedTable
                loadMore={loadMore}
                loading={isLoadingMore}
                skeleton={renderSkeleton}
                groupCounts={groupCounts}
                loaderRef={infiniteLoaderRef}
                contentIds={billingInvoiceids}
                isReachingEnd={isReachingEnd}
                fixedItemHeight={tableRowHeight}
                noContentRenderer={renderEmptyState}
                groupContent={renderBillingInvoicesHeader}
                renderContentRow={renderBillingInvoiceRow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Invoices.propTypes = {
  online: PropTypes.bool.isRequired,
  canView: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getBillingInvoices: PropTypes.func.isRequired,
  downloadBillingInvoicePdf: PropTypes.func.isRequired
};

export default connect(null, { getBillingInvoices, downloadBillingInvoicePdf })(Invoices);
