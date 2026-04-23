import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useCallback } from "react";

import getPath from "../../../../config/url";
import { orgBalanceToUsd } from "../../../../lib/number";
import { stringifyUrlAndParams } from "../../../../lib/object";
import SuspenceComponent from "../../../../components/suspense";
import { useWithSWR } from "../../../../components/swr/withSWR";
import LineSkeleton from "../../../../components/skeletons/common/line";
import getSmsMeteredPrices from "../../../../actions/smsMeteredprices/getSmsMeteredPrices";

const Messaging = ({ auth, online, country, getSmsMeteredPrices }) => {
  const fetchOn = useCallback(() => true, []);

  const baseUrl = useMemo(() => {
    return stringifyUrlAndParams(getPath("smsMeterdPricesPath").as, { country });
  }, [country]);

  const { data } = useWithSWR({ auth, online, baseUrl, fetchOn, fetcher: getSmsMeteredPrices });

  const prices = useMemo(() => {
    if (!data) return undefined;

    const obj = {};
    Object.values(data.sms_metered_price || {}).forEach((smp) => {
      obj[smp.attributes.key] = obj[smp.attributes.key] || {};
      obj[smp.attributes.key][smp.attributes.number_type] = smp;
    });
    return obj;
  }, [data]);

  const skeleton = useCallback(() => <LineSkeleton width={150} height={30} />, []);

  const markedUpFee = useCallback(({ attributes }) => {
    if (attributes.fee_type === "value_markup") {
      return orgBalanceToUsd(attributes.price + attributes.fee).toFixed(4);
    }

    const markUp = (attributes.fee / 100.0) * attributes.price;
    return orgBalanceToUsd(attributes.price + markUp).toFixed(4);
  }, []);

  return (
    <section className="usage-fee-body is-opened">
      <div className="usage-fee-table three">
        <div className="usage-fee-table-row header">
          <div className="usage-fee-table-cell">SMS/MMS</div>
          <div className="usage-fee-table-cell">Toll free</div>
          <div className="usage-fee-table-cell">Short code</div>
          <div className="usage-fee-table-cell">Long code</div>
        </div>
        <div className="usage-fee-table-row">
          <div className="usage-fee-table-cell">SMS outbound</div>
          <div className="usage-fee-table-cell">
            <SuspenceComponent
              noAuth
              hasData
              auth={auth}
              data={prices}
              skeleton={skeleton}
              component={() =>
                prices.outbound_sms?.toll_free ? (
                  <>
                    <b>{`$${markedUpFee(prices.outbound_sms.toll_free)}`}</b>
                    &nbsp;per sms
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
              data={prices}
              skeleton={skeleton}
              component={() =>
                prices.outbound_sms?.short_code ? (
                  <>
                    <b>{`$${markedUpFee(prices.outbound_sms.short_code)}`}</b>
                    &nbsp;per sms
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
              data={prices}
              skeleton={skeleton}
              component={() =>
                prices.outbound_sms?.long_code ? (
                  <>
                    <b>{`$${markedUpFee(prices.outbound_sms.long_code)}`}</b>
                    &nbsp;per sms
                  </>
                ) : (
                  "N/A"
                )
              }
            />
          </div>
        </div>
        <div className="usage-fee-table-row">
          <div className="usage-fee-table-cell">SMS inbound</div>
          <div className="usage-fee-table-cell">
            <SuspenceComponent
              noAuth
              hasData
              auth={auth}
              data={prices}
              skeleton={skeleton}
              component={() =>
                prices.inbound_sms?.toll_free ? (
                  <>
                    <b>{`$${markedUpFee(prices.inbound_sms.toll_free)}`}</b>
                    &nbsp;per sms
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
              data={prices}
              skeleton={skeleton}
              component={() =>
                prices.inbound_sms?.short_code ? (
                  <>
                    <b>{`$${markedUpFee(prices.inbound_sms.short_code)}`}</b>
                    &nbsp;per sms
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
              data={prices}
              skeleton={skeleton}
              component={() =>
                prices.inbound_sms?.long_code ? (
                  <>
                    <b>{`$${markedUpFee(prices.inbound_sms.long_code)}`}</b>
                    &nbsp;per sms
                  </>
                ) : (
                  "N/A"
                )
              }
            />
          </div>
        </div>
        <div className="usage-fee-table-row">
          <div className="usage-fee-table-cell">MMS outbound</div>
          <div className="usage-fee-table-cell">
            <SuspenceComponent
              noAuth
              hasData
              auth={auth}
              data={prices}
              skeleton={skeleton}
              component={() =>
                prices.outbound_mms?.toll_free ? (
                  <>
                    <b>{`$${markedUpFee(prices.outbound_mms.toll_free)}`}</b>
                    &nbsp;per mms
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
              data={prices}
              skeleton={skeleton}
              component={() =>
                prices.outbound_mms?.short_code ? (
                  <>
                    <b>{`$${markedUpFee(prices.outbound_mms.short_code)}`}</b>
                    &nbsp;per mms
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
              data={prices}
              skeleton={skeleton}
              component={() =>
                prices.outbound_mms?.long_code ? (
                  <>
                    <b>{`$${markedUpFee(prices.outbound_mms.long_code)}`}</b>
                    &nbsp;per mms
                  </>
                ) : (
                  "N/A"
                )
              }
            />
          </div>
        </div>
        <div className="usage-fee-table-row">
          <div className="usage-fee-table-cell">MMS inbound</div>
          <div className="usage-fee-table-cell">
            <SuspenceComponent
              noAuth
              hasData
              auth={auth}
              data={prices}
              skeleton={skeleton}
              component={() =>
                prices.inbound_mms?.toll_free ? (
                  <>
                    <b>{`$${markedUpFee(prices.inbound_mms.toll_free)}`}</b>
                    &nbsp;per mms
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
              data={prices}
              skeleton={skeleton}
              component={() =>
                prices.inbound_mms?.short_code ? (
                  <>
                    <b>{`$${markedUpFee(prices.inbound_mms.short_code)}`}</b>
                    &nbsp;per mms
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
              data={prices}
              skeleton={skeleton}
              component={() =>
                prices.inbound_mms?.long_code ? (
                  <>
                    <b>{`$${markedUpFee(prices.inbound_mms.long_code)}`}</b>
                    &nbsp;per mms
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

Messaging.propTypes = {
  online: PropTypes.bool.isRequired,
  country: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getSmsMeteredPrices: PropTypes.func.isRequired
};

export default connect(null, {
  getSmsMeteredPrices
})(Messaging);
