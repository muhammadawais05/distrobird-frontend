import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useCallback } from "react";

import getPath from "../../../../config/url";
import { orgBalanceToUsd } from "../../../../lib/number";
import { stringifyUrlAndParams } from "../../../../lib/object";
import SuspenceComponent from "../../../../components/suspense";
import { useWithSWR } from "../../../../components/swr/withSWR";
import LineSkeleton from "../../../../components/skeletons/common/line";
import useDownloadLink from "../../../../components/hooks/useDownloadLink";
import getMeteredPrices from "../../../../actions/meteredPrices/getMeteredPrices";
import getInboundCallMeteredPrices from "../../../../actions/inboundCallMeteredPrices/getInboundCallMeteredPrices";

const Messaging = ({ auth, online, country, getMeteredPrices, getInboundCallMeteredPrices }) => {
  const fetchOn = useCallback(() => true, []);

  const meteredPricesBaseUrl = useMemo(() => {
    return stringifyUrlAndParams(getPath("meterdPricesPath").as, {
      keys: ["inbound_call", "call_recording", "call_transcription"]
    });
  }, []);

  const inboundCallMeteredPricesBaseUrl = useMemo(() => {
    return stringifyUrlAndParams(getPath("inboundCallMeterdPricesPath").as, { country });
  }, [country]);

  const { renderDownloadLink } = useDownloadLink();

  const { data: meteredPricesData } = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: getMeteredPrices,
    baseUrl: meteredPricesBaseUrl
  });

  const { data: inboundCallMeteredPricesData } = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: getInboundCallMeteredPrices,
    baseUrl: inboundCallMeteredPricesBaseUrl
  });

  const meteredPrices = useMemo(() => {
    if (!meteredPricesData) return undefined;

    const obj = {};
    Object.values(meteredPricesData.metered_price).forEach((mp) => {
      obj[mp.attributes.key] = mp;
    });
    return obj;
  }, [meteredPricesData]);

  const inboundCallMeteredPrices = useMemo(() => {
    if (!inboundCallMeteredPricesData) return undefined;

    const obj = {};
    Object.values(inboundCallMeteredPricesData.inbound_call_metered_price || {}).forEach((icmp) => {
      obj[icmp.attributes.number_type] = icmp;
    });
    return obj;
  }, [inboundCallMeteredPricesData]);

  const skeleton = useCallback(() => <LineSkeleton width={150} height={30} />, []);

  const markedUpFee = useCallback((price, feeType, fee) => {
    if (feeType === "value_markup") {
      return orgBalanceToUsd(price + fee).toFixed(4);
    }

    const markUp = (fee / 100.0) * price;
    return orgBalanceToUsd(price + markUp).toFixed(4);
  }, []);

  return (
    <section className="usage-fee-body is-opened">
      <div className="usage-fee-table">
        <div className="usage-fee-table-row header">
          <div className="usage-fee-table-cell">Voice</div>
          <div className="usage-fee-table-cell" />
          <div className="usage-fee-table-cell">Local</div>
          <div className="usage-fee-table-cell">Toll fee from mobile</div>
          <div className="usage-fee-table-cell">Toll free from landline</div>
        </div>
        <div className="usage-fee-table-row">
          <div className="usage-fee-table-cell">Inbound</div>
          <div className="usage-fee-table-cell" />
          <div className="usage-fee-table-cell">
            <SuspenceComponent
              noAuth
              hasData
              auth={auth}
              skeleton={skeleton}
              data={meteredPrices && inboundCallMeteredPrices}
              component={() =>
                inboundCallMeteredPrices.local ? (
                  <>
                    <b>{`$${markedUpFee(
                      inboundCallMeteredPrices.local.attributes.base_rate,
                      meteredPrices.inbound_call.attributes.fee_type,
                      meteredPrices.inbound_call.attributes.fee
                    )}`}</b>
                    &nbsp;per min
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
              skeleton={skeleton}
              data={meteredPrices && inboundCallMeteredPrices}
              component={() =>
                inboundCallMeteredPrices.toll_free_from_mobile ? (
                  <>
                    <b>{`$${markedUpFee(
                      inboundCallMeteredPrices.toll_free_from_mobile.attributes.base_rate,
                      meteredPrices.inbound_call.attributes.fee_type,
                      meteredPrices.inbound_call.attributes.fee
                    )}`}</b>
                    &nbsp;per min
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
              skeleton={skeleton}
              data={meteredPrices && inboundCallMeteredPrices}
              component={() =>
                inboundCallMeteredPrices.toll_free_from_landline ? (
                  <>
                    <b>{`$${markedUpFee(
                      inboundCallMeteredPrices.toll_free_from_landline.attributes.base_rate,
                      meteredPrices.inbound_call.attributes.fee_type,
                      meteredPrices.inbound_call.attributes.fee
                    )}`}</b>
                    &nbsp;per min
                  </>
                ) : (
                  "N/A"
                )
              }
            />
          </div>
        </div>
        <div className="usage-fee-table-row">
          <div className="usage-fee-table-cell">Call recording</div>
          <div className="usage-fee-table-cell">
            <SuspenceComponent
              noAuth
              hasData
              auth={auth}
              skeleton={skeleton}
              data={meteredPrices}
              component={() => (
                <>
                  <b>{`$${markedUpFee(
                    meteredPrices.call_recording.attributes.base_price,
                    meteredPrices.call_recording.attributes.fee_type,
                    meteredPrices.call_recording.attributes.fee
                  )}`}</b>
                  &nbsp;per min
                </>
              )}
            />
          </div>
          <div className="usage-fee-table-cell" />
          <div className="usage-fee-table-cell" />
          <div className="usage-fee-table-cell" />
        </div>
        <div className="usage-fee-table-row">
          <div className="usage-fee-table-cell">Call transcription</div>
          <div className="usage-fee-table-cell">
            <SuspenceComponent
              noAuth
              hasData
              auth={auth}
              skeleton={skeleton}
              data={meteredPrices}
              component={() => (
                <>
                  <b>{`$${markedUpFee(
                    meteredPrices.call_transcription.attributes.base_price,
                    meteredPrices.call_transcription.attributes.fee_type,
                    meteredPrices.call_transcription.attributes.fee
                  )}`}</b>
                  &nbsp;per min
                </>
              )}
            />
          </div>
          <div className="usage-fee-table-cell" />
          <div className="usage-fee-table-cell" />
          <div className="usage-fee-table-cell" />
        </div>
        <div className="usage-fee-table-row">
          <div className="usage-fee-table-cell">Outbound</div>
          <div className="usage-fee-table-cell is-fullwidth">
            {renderDownloadLink({
              className: "has-text-white",
              href: "/distrobird-outbound-call-rates.csv",
              children: <b>Download outbound rate sheet</b>
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

Messaging.propTypes = {
  online: PropTypes.bool.isRequired,
  country: PropTypes.string.isRequired,
  getMeteredPrices: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getInboundCallMeteredPrices: PropTypes.func.isRequired
};

export default connect(null, {
  getMeteredPrices,
  getInboundCallMeteredPrices
})(Messaging);
