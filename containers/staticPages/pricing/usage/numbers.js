import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useCallback } from "react";

import getPath from "../../../../config/url";
import { stringifyUrlAndParams } from "../../../../lib/object";
import SuspenceComponent from "../../../../components/suspense";
import { useWithSWR } from "../../../../components/swr/withSWR";
import LineSkeleton from "../../../../components/skeletons/common/line";
import { numberWithCommas, orgBalanceToUsd } from "../../../../lib/number";
import getNumberMeteredPrices from "../../../../actions/numberMeteredPrices/getNumberMeteredPrices";

const Numbers = ({ auth, online, country, getNumberMeteredPrices }) => {
  const fetchOn = useCallback(() => true, []);

  const baseUrl = useMemo(() => {
    return stringifyUrlAndParams(getPath("numberMeterdPricesPath").as, { country });
  }, [country]);

  const { data } = useWithSWR({ auth, online, baseUrl, fetchOn, fetcher: getNumberMeteredPrices });

  const numbers = useMemo(() => {
    if (!data) return undefined;

    const obj = {};
    Object.values(data.number_metered_price || {}).forEach((nmp) => {
      obj[nmp.attributes.number_type] = nmp;
    });
    return obj;
  }, [data]);

  const skeleton = useCallback(() => <LineSkeleton width={150} height={30} />, []);

  return (
    <section className="usage-fee-body is-opened">
      <div className="usage-fee-table three">
        <div className="usage-fee-table-row header">
          <div className="usage-fee-table-cell">Number type</div>
          <div className="usage-fee-table-cell">Initial fee</div>
          <div className="usage-fee-table-cell">Recurring fee</div>
        </div>
        <div className="usage-fee-table-row">
          <div className="usage-fee-table-cell">Local</div>
          <div className="usage-fee-table-cell">
            <SuspenceComponent
              noAuth
              hasData
              auth={auth}
              data={numbers}
              skeleton={skeleton}
              component={() =>
                numbers.local ? (
                  <>
                    <b>{`${numberWithCommas(orgBalanceToUsd(numbers.local.attributes.nrc), "USD", 2)}`}</b>
                    &nbsp;per number
                  </>
                ) : (
                  "N/A"
                )
              }
            />
          </div>
          <div className="usage-fee-table-cell">
            <SuspenceComponent
              noAuth
              hasData
              auth={auth}
              data={numbers}
              skeleton={skeleton}
              component={() =>
                numbers.local ? (
                  <>
                    <b>{`${numberWithCommas(orgBalanceToUsd(numbers.local.attributes.mrc), "USD", 2)}`}</b>
                    &nbsp;per month
                  </>
                ) : (
                  "N/A"
                )
              }
            />
          </div>
        </div>
        <div className="usage-fee-table-row">
          <div className="usage-fee-table-cell">Toll free</div>
          <div className="usage-fee-table-cell">
            <SuspenceComponent
              noAuth
              hasData
              auth={auth}
              data={numbers}
              skeleton={skeleton}
              component={() =>
                numbers.toll_free ? (
                  <>
                    <b>{`${numberWithCommas(orgBalanceToUsd(numbers.toll_free.attributes.nrc), "USD", 2)}`}</b>
                    &nbsp;per number
                  </>
                ) : (
                  "N/A"
                )
              }
            />
          </div>
          <div className="usage-fee-table-cell">
            <SuspenceComponent
              noAuth
              hasData
              auth={auth}
              data={numbers}
              skeleton={skeleton}
              component={() =>
                numbers.toll_free ? (
                  <>
                    <b>{`${numberWithCommas(orgBalanceToUsd(numbers.toll_free.attributes.mrc), "USD", 2)}`}</b>
                    &nbsp;per month
                  </>
                ) : (
                  "N/A"
                )
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};

Numbers.propTypes = {
  online: PropTypes.bool.isRequired,
  country: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getNumberMeteredPrices: PropTypes.func.isRequired
};

export default connect(null, {
  getNumberMeteredPrices
})(Numbers);
