import Router from "next/router";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect } from "react";

import Stats from "./components/stats";
import getPath from "../../../config/url";
import OutboundHeatMap from "./components/outboundHeatMap";
import { useWithSWR } from "../../../components/swr/withSWR";
import { DISABLE_ALL_REVALIDATION } from "../../../config/swr";
import useIsClient from "../../../components/hooks/useIsClient";
import QueryFilter from "../../../components/queryBuilder/queryFilter";
import CallDispositionBlock from "../oldCalls/dashboard/callDispositionBlock";
import getCampaignStat from "../../../actions/reports/campaigns/getCampaignStat";
import { generateCampaignStat } from "../../../lib/resourceUtil/reports/campaign";
import getCallDispositionConferences from "../../../actions/reports/conferences/getCallDispositionConferences";

const queryFilterParams = { page: "call_campaign_reports_dashboard" };

const dashboard = ({ type, auth, online, getCampaignStat, getCallDispositionConferences }) => {
  const isClient = useIsClient();

  const campaignId = useMemo(() => {
    if (isClient) {
      return Router.query.id;
    }
  }, [isClient]);

  const mutateCampaignStat = useRef();
  const campaignStatBaseUrl = useRef("");
  const [params, setParams] = useState({
    type,
    campaign_id: campaignId
  });
  const [refreshing, setRefreshing] = useState(false);
  const mutateCallDispositionStat = useRef();
  const mutateCallDispositionChart = useRef();
  const callDispositionStatBaseUrl = useRef("");

  if (campaignId) {
    if (campaignStatBaseUrl.current === "" && auth.organization?.id) {
      campaignStatBaseUrl.current = getPath("campaignsStatsPath", {
        organization_id: auth.organization.id
      }).as;
    }

    if (callDispositionStatBaseUrl.current === "" && auth.organization?.id) {
      callDispositionStatBaseUrl.current = getPath("callDispositionConferencesPath", {
        organization_id: auth.organization.id
      }).as;
    }
  }

  const setCampaignStatCallbacks = ({ mutateData }) => {
    mutateCampaignStat.current = mutateData;
  };

  const setCallDispositionStatCallbacks = ({ mutateData }) => {
    mutateCallDispositionStat.current = mutateData;
  };

  const setCallDispositionChartCallbacks = ({ mutateData }) => {
    mutateCallDispositionChart.current = mutateData;
  };

  const fetchOn = () => !!campaignId;

  const campaignStat = useWithSWR({
    auth,
    online,
    fetchOn: fetchOn,
    fetcher: getCampaignStat,
    config: DISABLE_ALL_REVALIDATION,
    baseUrl: campaignStatBaseUrl.current,
    setCallbacks: setCampaignStatCallbacks,
    params: { ...params, type: `for_${type}` }
  });

  const callDispositionStat = useWithSWR({
    auth,
    online,
    params,
    fetchOn: fetchOn,
    config: DISABLE_ALL_REVALIDATION,
    fetcher: getCallDispositionConferences,
    baseUrl: callDispositionStatBaseUrl.current,
    setCallbacks: setCallDispositionStatCallbacks
  });

  const callDispositionChartData = useWithSWR({
    auth,
    online,
    fetchOn: fetchOn,
    config: DISABLE_ALL_REVALIDATION,
    fetcher: getCallDispositionConferences,
    baseUrl: callDispositionStatBaseUrl.current,
    setCallbacks: setCallDispositionChartCallbacks,
    params: { ...params, type: "for_chart", normalize: false }
  });

  useEffect(() => {
    setRefreshing(
      campaignStat.isValidating || callDispositionStat.isValidating || callDispositionChartData.isValidating
    );
  }, [campaignStat.isValidating, callDispositionStat.isValidating, callDispositionChartData.isValidating]);

  const onFilterChange = ({ validFilters, params }) => {
    if (validFilters) setParams({ ...params, ...{ campaign_id: campaignId } });
  };

  const refresh = () => {
    if (!online || refreshing) return;

    mutateCampaignStat.current({});
    mutateCallDispositionStat.current({});
    mutateCallDispositionChart.current({});
  };

  return (
    <section data-content="1" className="reports tab-content-wrapper is-opened">
      <section className="table-options-wrapper for-reports">
        <div className="table-options-group level">
          <div className="level-left filters-section people">
            <QueryFilter auth={auth} online={online} onChange={onFilterChange} params={queryFilterParams} />
          </div>
          <div className="level-right">
            <div className="level-item">
              <button type="button" onClick={refresh} disabled={refreshing} className="button is-link">
                {refreshing ? "Refreshing" : "Refresh"}
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="reports-container">
        <Stats data={generateCampaignStat(campaignStat?.data || {})} />
        <CallDispositionBlock
          auth={auth}
          callDispositionStat={callDispositionStat}
          callDispositionChartData={callDispositionChartData}
        />
        <OutboundHeatMap type={type} auth={auth} online={online} campaignId={campaignId} />
      </section>
    </section>
  );
};

dashboard.propTypes = {
  type: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  getCampaignStat: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getCampaignStat,
  getCallDispositionConferences
})(dashboard);
