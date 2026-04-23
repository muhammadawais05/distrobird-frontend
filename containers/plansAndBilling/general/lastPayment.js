import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo } from "react";

import getPath from "../../../config/url";
import { numberWithCommas } from "../../../lib/number";
import { formatTableDate } from "../../../lib/dateUtil";
import { useWithSWR } from "../../../components/swr/withSWR";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";
import getTransactions from "../../../actions/transactions/getTransactions";

const LastPayment = ({ auth, online, canView, getTransactions }) => {
  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("getTransactionsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  const fetchOn = () => canView;

  const { data: lastTransactionData } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetchOn,
    fetcher: getTransactions
  });

  return (
    <div className="table-options-wrapper">
      <div className="table-options-group level has-text">
        <div className="level-left filters-section delete-contacts has-text">
          <div className="level-item">
            <p className="filter-text">
              <SuspenseComponent
                hasData
                auth={auth}
                data={lastTransactionData}
                skeleton={() => <LineSkeleton width={600} height={15} />}
                component={() => {
                  const transaction = Object.values(lastTransactionData.transaction || {})[0];

                  return transaction ? (
                    <>
                      Last payment for <b>{numberWithCommas(transaction.attributes.amount / 100.0, "USD", 2)}</b> was
                      made <b>{formatTableDate(transaction.attributes.created_at, true)}</b>
                    </>
                  ) : (
                    <>No payment has been made yet</>
                  );
                }}
              />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

LastPayment.propTypes = {
  online: PropTypes.bool.isRequired,
  canView: PropTypes.bool.isRequired,
  getTransactions: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getTransactions })(LastPayment);
