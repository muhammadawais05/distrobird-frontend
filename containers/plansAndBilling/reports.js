import PropTypes from "prop-types";
import { connect } from "react-redux";

import { capitalize } from "../../lib/object";
import { numberWithCommas } from "../../lib/number";
import { formatTableDate } from "../../lib/dateUtil";
import SuspenseComponent from "../../components/suspense";
import LineSkeleton from "../../components/skeletons/common/line";

const Reports = ({ auth, balance, organizationStat, lastBillingInvoiceData }) => {
  const billingInvoice = Object.values(lastBillingInvoiceData?.billing_invoice || {})[0];

  const renderReports = () => (
    <>
      <div className="level-item has-text-centered">
        <div>
          {billingInvoice ? (
            <>
              <h3 className="data-head">{numberWithCommas(billingInvoice.attributes.amount / 100)}</h3>
              <p className="data-text">Last Invoice</p>
              <p className="data-subtext">
                {formatTableDate(billingInvoice.attributes.created_at)}
                {" | "}
                {capitalize(billingInvoice.attributes.status)}
              </p>
            </>
          ) : (
            <>
              <h3 className="data-head">--</h3>
              <p className="data-text">Last Invoice</p>
              <p className="data-subtext"> &nbsp; </p>
            </>
          )}
        </div>
      </div>
      <div className="level-item has-text-centered">
        <div>
          <h3 className="data-head">{numberWithCommas(balance / 100.0 / 1000.0, "USD", 2)}</h3>
          <p className="data-text">Current Balance</p>
          <p className="data-subtext"> &nbsp; </p>
        </div>
      </div>
      <div className="level-item has-text-centered">
        <div>
          <h3 className="data-head">{numberWithCommas(balance / 100.0 / 1000.0, "USD", 2)}</h3>
          <p className="data-text">Credit Balance</p>
          <p className="data-subtext"> &nbsp; </p>
        </div>
      </div>
      <div className="level-item has-text-centered">
        <div>
          <h3 className="data-head">{organizationStat.licenses_count - organizationStat.free_licenses_count}</h3>
          <p className="data-text">Licenses</p>
          <p className="data-subtext"> &nbsp; </p>
        </div>
      </div>
      <div className="level-item has-text-centered">
        <div>
          <h3 className="data-head">{organizationStat.numbers_count}</h3>
          <p className="data-text">Numbers</p>
          <p className="data-subtext"> &nbsp; </p>
        </div>
      </div>
    </>
  );

  const renderSkeleton = () => (
    <>
      {[0, 1, 2, 3].map((key) => (
        <div key={key} className="level-item has-text-centered">
          <div>
            <h3 className="data-head">
              <LineSkeleton width={100} height={30} />
            </h3>
            <p>
              <LineSkeleton width={130} height={10} />
            </p>
            <p className="data-subtext"> &nbsp; </p>
          </div>
        </div>
      ))}
    </>
  );

  return (
    <div className="reports-wrapper extended">
      <div className="report-block level">
        <SuspenseComponent
          hasData
          auth={auth}
          component={renderReports}
          skeleton={renderSkeleton}
          data={organizationStat ? lastBillingInvoiceData : undefined}
        />
      </div>
    </div>
  );
};

Reports.defaultProps = {
  balance: undefined,
  lastBillingInvoiceData: undefined
};

Reports.propTypes = {
  balance: PropTypes.number,
  auth: PropTypes.instanceOf(Object).isRequired,
  lastBillingInvoiceData: PropTypes.instanceOf(Object),
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ balance: { balance } }) => ({ balance });

export default connect(mapStateToProps, {})(Reports);
