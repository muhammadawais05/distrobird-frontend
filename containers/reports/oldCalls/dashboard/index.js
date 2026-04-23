import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState, useEffect } from "react";

import getPath from "../../../../config/url";
import CallStatBlock from "./callStatBlock";
import CallPurposeBlock from "./callPurposeBlock";
import CallDispositionBlock from "./callDispositionBlock";
import { useWithSWR } from "../../../../components/swr/withSWR";
import { DISABLE_ALL_REVALIDATION } from "../../../../config/swr";
import QueryFilter from "../../../../components/queryBuilder/queryFilter";
import getConferences from "../../../../actions/reports/conferences/getConferences";
import getCallPurposeConferences from "../../../../actions/reports/conferences/getCallPurposeConferences";
import getCallDispositionConferences from "../../../../actions/reports/conferences/getCallDispositionConferences";

const queryFilterParams = { page: "call_reports_dashboard" };

const Dashboard = ({
  auth,
  online,
  getConferences,
  canViewReports,
  getCallPurposeConferences,
  getCallDispositionConferences
}) => {
  const mutateCallStat = useRef();
  const callStatBaseUrl = useRef("");
  const mutateCallPurposeStat = useRef();
  const mutateCallPurposeChart = useRef();
  const callPurposeStatBaseUrl = useRef("");
  const mutateCallDispositionStat = useRef();
  const mutateCallDispositionChart = useRef();
  const callDispositionStatBaseUrl = useRef("");

  const [params, setParams] = useState({});
  const [refreshing, setRefreshing] = useState(false);

  const onFilterChange = ({ validFilters, params }) => {
    if (validFilters) setParams(params);
  };

  if (callStatBaseUrl.current === "" && auth.organization?.id) {
    callStatBaseUrl.current = getPath("lifetimeConferencesPath", {
      organization_id: auth.organization.id
    }).as;
  }

  if (callPurposeStatBaseUrl.current === "" && auth.organization?.id) {
    callPurposeStatBaseUrl.current = getPath("callPurposeConferencesPath", {
      organization_id: auth.organization.id
    }).as;
  }

  if (callDispositionStatBaseUrl.current === "" && auth.organization?.id) {
    callDispositionStatBaseUrl.current = getPath(
      "callDispositionConferencesPath",
      {
        organization_id: auth.organization.id
      }
    ).as;
  }

  const setCallStatCallbacks = ({ mutateData }) => {
    mutateCallStat.current = mutateData;
  };

  const setCallPurposeStatCallbacks = ({ mutateData }) => {
    mutateCallPurposeStat.current = mutateData;
  };

  const setCallDispositionStatCallbacks = ({ mutateData }) => {
    mutateCallDispositionStat.current = mutateData;
  };

  const setCallPurposeChartCallbacks = ({ mutateData }) => {
    mutateCallPurposeChart.current = mutateData;
  };

  const setCallDispositionChartCallbacks = ({ mutateData }) => {
    mutateCallDispositionChart.current = mutateData;
  };

  const fetchOn = () => {
    if (canViewReports) return true;

    throw "cannot view call reports";
  };

  const callStat = useWithSWR({
    auth,
    online,
    params,
    fetchOn,
    fetcher: getConferences,
    baseUrl: callStatBaseUrl.current,
    config: DISABLE_ALL_REVALIDATION,
    setCallbacks: setCallStatCallbacks
  });

  const callPurposeStat = useWithSWR({
    auth,
    online,
    params,
    fetchOn,
    config: DISABLE_ALL_REVALIDATION,
    fetcher: getCallPurposeConferences,
    baseUrl: callPurposeStatBaseUrl.current,
    setCallbacks: setCallPurposeStatCallbacks
  });

  const callDispositionStat = useWithSWR({
    auth,
    online,
    params,
    fetchOn,
    config: DISABLE_ALL_REVALIDATION,
    fetcher: getCallDispositionConferences,
    baseUrl: callDispositionStatBaseUrl.current,
    setCallbacks: setCallDispositionStatCallbacks
  });

  const callPurposeChartData = useWithSWR({
    auth,
    online,
    fetchOn,
    config: DISABLE_ALL_REVALIDATION,
    fetcher: getCallPurposeConferences,
    baseUrl: callPurposeStatBaseUrl.current,
    setCallbacks: setCallPurposeChartCallbacks,
    params: { ...params, type: "for_chart", normalize: false }
  });

  const callDispositionChartData = useWithSWR({
    auth,
    online,
    fetchOn,
    config: DISABLE_ALL_REVALIDATION,
    fetcher: getCallDispositionConferences,
    baseUrl: callDispositionStatBaseUrl.current,
    setCallbacks: setCallDispositionChartCallbacks,
    params: { ...params, type: "for_chart", normalize: false }
  });

  useEffect(() => {
    setRefreshing(
      callStat.isValidating ||
        callPurposeStat.isValidating ||
        callDispositionStat.isValidating ||
        callPurposeChartData.isValidating ||
        callDispositionChartData.isValidating
    );
  }, [
    callStat.isValidating,
    callPurposeStat.isValidating,
    callDispositionStat.isValidating,
    callPurposeChartData.isValidating,
    callDispositionChartData.isValidating
  ]);

  const refresh = () => {
    if (!online || refreshing) return;

    mutateCallStat.current({});
    mutateCallPurposeStat.current({});
    mutateCallPurposeChart.current({});
    mutateCallDispositionStat.current({});
    mutateCallDispositionChart.current({});
  };

  return (
    <section className="dashboard reports tab-content-wrapper is-opened">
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
            {canViewReports && (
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
            )}
          </div>
        </div>
      </section>
      <section className="reports-container">
        <CallStatBlock auth={auth} callStat={callStat} />
        <CallPurposeBlock
          auth={auth}
          callPurposeStat={callPurposeStat}
          callPurposeChartData={callPurposeChartData}
        />
        <CallDispositionBlock
          auth={auth}
          callDispositionStat={callDispositionStat}
          callDispositionChartData={callDispositionChartData}
        />
      </section>
    </section>
  );
};

Dashboard.propTypes = {
  online: PropTypes.bool.isRequired,
  canViewReports: PropTypes.bool.isRequired,
  getConferences: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getCallPurposeConferences: PropTypes.func.isRequired,
  getCallDispositionConferences: PropTypes.func.isRequired
};

export default connect(
  null,
  { getCallPurposeConferences, getConferences, getCallDispositionConferences }
)(Dashboard);
