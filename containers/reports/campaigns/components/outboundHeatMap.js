import PropTypes from "prop-types";
import dynamic from "next/dynamic";
import { connect } from "react-redux";
import { useRef, useState, useEffect } from "react";

import getPath from "../../../../config/url";
import {
  MAP_DAY_OF_WEEK,
  generateHeapMapConfig
} from "../../../../lib/resourceUtil/reports/campaign";
import SuspenseComponent from "../../../../components/suspense";
import { useWithSWR } from "../../../../components/swr/withSWR";
import { DISABLE_ALL_REVALIDATION } from "../../../../config/swr";
import QueryFilter from "../../../../components/queryBuilder/queryFilter";
import getOutboundHeatMap from "../../../../actions/reports/campaigns/getOutboundHeatMap";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });
const queryFilterParams = { page: "call_campaign_reports_heatmap" };
const outboundHeatMap = ({
  type,
  auth,
  online,
  campaignId,
  getOutboundHeatMap
}) => {
  const [params, setParams] = useState({
    type,
    campaign_id: campaignId
  });
  const mutateOutboundHeatMap = useRef();
  const outboundHeatMapBaseUrl = useRef("");
  const [refreshing, setRefreshing] = useState(false);

  if (
    campaignId &&
    outboundHeatMapBaseUrl.current === "" &&
    auth.organization?.id
  ) {
    outboundHeatMapBaseUrl.current = getPath("OutboundHeatMapPath", {
      organization_id: auth.organization.id
    }).as;
  }

  const setOutboundHeatMapCallbacks = ({ mutateData }) => {
    mutateOutboundHeatMap.current = mutateData;
  };

  const fetchOn = () => !!campaignId;

  const onFilterChange = ({ validFilters, params }) => {
    if (validFilters) setParams({ ...params, ...{ campaign_id: campaignId } });
  };

  const outboundHeatMapCallData = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: getOutboundHeatMap,
    config: DISABLE_ALL_REVALIDATION,
    baseUrl: outboundHeatMapBaseUrl.current,
    setCallbacks: setOutboundHeatMapCallbacks,
    params: { ...params, type: "for_heatmap", normalize: false }
  });

  useEffect(() => {
    setRefreshing(outboundHeatMapCallData.isValidating);
  }, [outboundHeatMapCallData.isValidating]);

  const refresh = () => {
    if (!online || refreshing) return;

    mutateOutboundHeatMap.current({});
  };

  const renderHeatMap = ({ data }) => {
    const config = generateHeapMapConfig(data);
    return config ? (
      <>
        {renderPeakTime(config.dayOfWeekData)}
        <Chart
          type="heatmap"
          width="100%"
          height="250rem"
          series={config.series}
          options={config.options}
        />
      </>
    ) : (
      <></>
    );
  };

  const heatMapSkeleton = () => <></>;

  const renderTime = (items) => {
    if (!items) return;
    return items.map((item, index) => (
      <h6 key={index} className="stats-head">
        {item.time_range}
      </h6>
    ));
  };

  const renderWeekDays = (dayOfWeekData) => {
    return Object.values(MAP_DAY_OF_WEEK).map((day, index) => {
      const timeRange = dayOfWeekData[day];
      return (
        <>
          {timeRange && (
            <div key={index} className="stats-group">
              {renderTime(timeRange)}
              <p className="stats-text">{day}</p>
            </div>
          )}
        </>
      );
    });
  };

  const renderPeakTime = (dayOfWeekData) => {
    return (
      <>
        <div className="stats-wrapper inline is-centered is-small">
          {renderWeekDays(dayOfWeekData)}
        </div>
      </>
    );
  };

  return (
    <>
      <section className="table-options-wrapper for-reports">
        <div className="table-options-group level">
          <div className="level-left filters-section people">
            <QueryFilter
              auth={auth}
              online={online}
              onChange={onFilterChange}
              params={queryFilterParams}
            />
          </div>
          <div className="level-right">
            <div className="level-item">
              <button
                type="button"
                onClick={refresh}
                disabled={refreshing}
                className="button is-link"
              >
                {refreshing ? "Refreshing" : "Refresh"}
              </button>
            </div>
          </div>
        </div>
      </section>
      <div className="reports-content-wrapper">
        <div className="reports-content-block col-12 row-7">
          <div className="block-header">
            <h6 className="header-text">
              <b>Outbound call activity by time of day</b>
            </h6>
          </div>
          <div className="block-body">
            <SuspenseComponent
              hasData
              auth={auth}
              component={renderHeatMap}
              skeleton={heatMapSkeleton}
              data={
                outboundHeatMapCallData.isValidating ||
                !outboundHeatMapCallData.data?.campaign
                  ? undefined
                  : outboundHeatMapCallData
              }
            />
          </div>
          <div className="block-footer is-spaced">
            <span></span>
            <div className="heatmap-legend is-blue">
              <span>Quietest</span>
              <div className="heatmap-legend-block for-15"></div>
              <div className="heatmap-legend-block for-35"></div>
              <div className="heatmap-legend-block for-55"></div>
              <div className="heatmap-legend-block for-75"></div>
              <div className="heatmap-legend-block for-100"></div>
              <span>Busiest</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

outboundHeatMap.defaultProps = {
  campaignId: undefined
};

outboundHeatMap.propTypes = {
  campaignId: PropTypes.string,
  type: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  getOutboundHeatMap: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getOutboundHeatMap })(outboundHeatMap);
