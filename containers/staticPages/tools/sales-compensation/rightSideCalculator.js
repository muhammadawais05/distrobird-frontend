import PropTypes from "prop-types";
import dynamic from "next/dynamic";
import { Field } from "react-final-form";
import CopyToClipboard from "react-copy-to-clipboard";

import { url } from "../../../../lib/object";
import { numberWithCommas } from "../../../../lib/number";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const RightSideCalculator = ({
  values,
  quotas,
  series,
  canShare,
  currentTab,
  commission,
  commissions,
  onClickReset,
  onQuotaSizeChange,
  onCommissionSizeChange
}) => {
  const seriesSum = series.reduce((a, b) => a + b);
  const options = {
    chart: { type: "donut" },
    dataLabels: { enabled: true },
    colors: ["#36A2EB", "#ff6384"],
    labels: [
      `${((series[0] * 100) / seriesSum || 0).toFixed(1)}% Variable Comp.`,
      `${((series[1] * 100) / seriesSum || 0).toFixed(1)}% Base Salary`
    ],
    plotOptions: { pie: { donut: { size: "45px" } } },
    legend: { show: true, markers: { width: 24, height: 12, radius: 0 } }
  };

  const options1 = {
    ...options,
    labels: [
      `${numberWithCommas(commission)} rep take*`,
      `${numberWithCommas(Math.abs(commission - values.quota))} company take*`
    ]
  };

  const getUrl = () => {
    const { ote, quota, quota_size, base_salary, variable_comp, commission_size, commission_rate } = values;

    // return `${url}${window.location.pathname}?req=quota_size:${quota_size.value}|quota:${quota}|commission_rate:${commission_rate}|variable_comp:${variable_comp}|base_salary:${base_salary}|ote:${ote}|commission_size:${commission_size.value}|commission:${commission}`;

    return `${url}${window.location.pathname}?req=${quota_size.value}|${quota}|${commission_rate}|${variable_comp}|${base_salary}|${ote}|${commission_size.value}|${commission}`;
  };

  return (
    <div className="calc-container-right">
      <div className="calc-result-container">
        {currentTab === 0 && (
          <div className="calc-block-section">
            <h3 className="calc-title smallest">Compensation breakdown</h3>
            <div className="calc-canvas-main">
              <Chart type="donut" series={series} options={options} />
            </div>
            <div className="calc-total flexed">
              <span className="calc-tagged">OTE</span>
              &nbsp;&nbsp;
              <span className="calc-currency-wrap">
                <span className="calc-currency medium">{numberWithCommas(values.ote || 0)}</span>
              </span>
            </div>
          </div>
        )}
        {currentTab === 1 && (
          <div className="calc-block-section">
            <h3 className="calc-title smallest">Quota</h3>
            <div className="calc-val-wrapper">
              <Field
                options={quotas}
                name="quota_size"
                placeholder="Select"
                component={SelectInput}
                className="select-option"
                onChange={onQuotaSizeChange}
              />

              <span className="calc-currency block medium">{numberWithCommas(values.quota || 0)}</span>
            </div>
            <br />
            <h3 className="calc-title smallest">Commission</h3>
            <div className="calc-val-wrapper">
              <Field
                placeholder="Select"
                options={commissions}
                name="commission_size"
                component={SelectInput}
                className="select-option"
                onChange={onCommissionSizeChange}
              />
              <span className="calc-currency block medium">{numberWithCommas(commission)}</span>
            </div>
            <br />
          </div>
        )}

        {currentTab === 2 && (
          <div className="calc-block-section">
            <h3 className="calc-title smallest">Commission breakdown</h3>
            <div className="calc-canvas-main">
              <Chart type="donut" options={options1} series={[commission, Math.abs(commission - values.quota)]} />
            </div>
            <div className="calc-total flexed">
              <span className="calc-tagged">OTE</span>
              &nbsp;&nbsp;
              <span className="calc-currency-wrap">
                <span className="calc-currency medium">{numberWithCommas(values.ote || 0)}</span>
              </span>
            </div>
          </div>
        )}
        <button type="button" onClick={onClickReset} className="button calc-button is-large is-fullwidth is-dark">
          Calculate again
        </button>
        {/* TODO: add toaster pop-up for copied */}
        {canShare && (
          <CopyToClipboard onCopy={() => {}} text={getUrl()}>
            <div className="calc-centered">
              <a className="calc-link">Share your results</a>
            </div>
          </CopyToClipboard>
        )}
      </div>
    </div>
  );
};

RightSideCalculator.propTypes = {
  canShare: PropTypes.bool.isRequired,
  commission: PropTypes.number.isRequired,
  currentTab: PropTypes.number.isRequired,
  onClickReset: PropTypes.func.isRequired,
  onQuotaSizeChange: PropTypes.func.isRequired,
  series: PropTypes.instanceOf(Object).isRequired,
  quotas: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  onCommissionSizeChange: PropTypes.func.isRequired,
  commissions: PropTypes.instanceOf(Object).isRequired
};

export default RightSideCalculator;
