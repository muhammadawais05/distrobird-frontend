import dynamic from "next/dynamic";
import PropTypes from "prop-types";

import SuspenseComponent from "../../../components/suspense";
import { getCallChartOptions } from "../../../lib/resourceUtil/reports/conferences";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const CallPurposeChart = ({ auth, callPurposeChartData }) => {
  const callPurposeChartSkeleton = () => <></>;

  const renderCallPurposeChart = ({ data }) => {
    const config = getCallChartOptions(data);
    return config ? (
      <Chart
        type="bar"
        width="100%"
        height="300rem"
        series={config.series}
        options={config.options}
      />
    ) : (
      <></>
    );
  };

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      component={renderCallPurposeChart}
      skeleton={callPurposeChartSkeleton}
      data={
        callPurposeChartData.isValidating
          ? undefined
          : callPurposeChartData.data
      }
    />
  );
};

CallPurposeChart.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  callPurposeChartData: PropTypes.instanceOf(Object).isRequired
};

export default CallPurposeChart;
