import dynamic from "next/dynamic";
import PropTypes from "prop-types";

import SuspenseComponent from "../../../components/suspense";
import { getCallChartOptions } from "../../../lib/resourceUtil/reports/conferences";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const CallDispositionChart = ({ auth, callDispositionChartData }) => {
  const callDispositionChartSkeleton = () => <></>;

  const renderCallDispositionChart = ({ data }) => {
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
      component={renderCallDispositionChart}
      skeleton={callDispositionChartSkeleton}
      data={
        callDispositionChartData.isValidating
          ? undefined
          : callDispositionChartData.data
      }
    />
  );
};

CallDispositionChart.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  callDispositionChartData: PropTypes.instanceOf(Object).isRequired
};

export default CallDispositionChart;
