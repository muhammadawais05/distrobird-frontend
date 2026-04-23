import pluralize from "pluralize";
import { useState } from "react";
import { Field, Form } from "react-final-form";

import PricingModal from "./pricingModal";
import DistroModal from "../../../components/modal";
import { numberWithCommas } from "../../../lib/number";
import useAppName from "../../../components/hooks/useAppName";
import NumberInput from "../../../components/inputs/numberInput";
import { FORM_SUBSCRIPTION, INCREASE_IN_OPP_PER_REP, MOST_EXPENSIVE_PER_SEAT_PRICING } from "../../../config/form";

const defaultRoiData = {
  number_of_reps: 10,
  opp_closed_won_rate: 5,
  average_deal_size: 12000,
  opp_per_rep_per_month: 60
};

const calculateROI = (values) => {
  const newOppPerRep = (INCREASE_IN_OPP_PER_REP / 100) * parseInt(values.opp_per_rep_per_month);
  const newRevenue =
    newOppPerRep * values.number_of_reps * (values.opp_closed_won_rate / 100) * values.average_deal_size;
  const totalSpend = values.number_of_reps * MOST_EXPENSIVE_PER_SEAT_PRICING;
  const roi = parseInt(newRevenue / totalSpend);

  return {
    roi,
    total_spend: `$${parseInt(totalSpend)}`,
    new_revenue: numberWithCommas(newRevenue),
    new_opp_per_rep: (Math.round(newOppPerRep * 10) / 10).toString() //toString() to remove trailing zeroes
  };
};

const RevenueCalculator = () => {
  const appName = useAppName();

  const [showModal, setShowModal] = useState(false);
  const [roiData, setRoiData] = useState(() => calculateROI(defaultRoiData));

  const onRoiSubmit = (values) => setRoiData(calculateROI(values));

  const handlePricingModal = () => setShowModal(!showModal);

  // TODO errors are not showing up on form
  const onValidateROI = (values) => {
    const errors = {};

    if (!values.average_deal_size) errors.average_deal_size = "Please enter a value";

    if (!values.opp_closed_won_rate) errors.opp_closed_won_rate = "Please enter a value";

    if (!values.opp_per_rep_per_month) errors.opp_per_rep_per_month = "Please enter a value";

    if (!values.number_of_reps) errors.number_of_reps = "Please enter a value";

    return errors;
  };

  const renderPricingModal = () => {
    return (
      <DistroModal open={showModal} closeModal={handlePricingModal} modalClass="relay-modal new">
        <PricingModal roiData={roiData} onCloseModal={handlePricingModal} />
      </DistroModal>
    );
  };

  return (
    <>
      {renderPricingModal()}

      <section id="roi-calculator" className="plan-calculator-section section-wrapper">
        <section className="onboarding-main-wrapper">
          <h5 className="section-header">
            Estimate the revenue impact of using {`${appName}`} to automate sales engagement
          </h5>
          <section className="calculator-wrapper">
            <header className="calculator-header">
              <p className="header-text">ROI Calculator</p>
            </header>
            <Form
              onSubmit={onRoiSubmit}
              validate={onValidateROI}
              initialValues={defaultRoiData}
              subscription={FORM_SUBSCRIPTION}
              render={({ hasValidationErrors, submitting, handleSubmit }) => (
                <form onSubmit={handleSubmit}>
                  <section className="calculator-body">
                    <section className="form-section">
                      <section className="input-group">
                        <label className="input-label" htmlFor="calc-opportunities">
                          <span className="label-text">Opportunities Per Rep / Month</span>
                        </label>
                        <Field
                          min={1}
                          isInteger
                          type="text"
                          component={NumberInput}
                          className="input-text"
                          id="calc-opportunities"
                          name="opp_per_rep_per_month"
                        />
                      </section>
                      <section className="input-group">
                        <label className="input-label" htmlFor="calc-reps-size">
                          <span className="label-text"># Of Reps Who Would Use {`${appName}`}</span>
                        </label>

                        <Field
                          min={1}
                          isInteger
                          type="text"
                          id="calc-reps-size"
                          name="number_of_reps"
                          component={NumberInput}
                          className="input-text"
                        />
                      </section>
                    </section>
                    <section className="form-section">
                      <section className="input-group">
                        <label className="input-label" htmlFor="calc-closed-won">
                          <span className="label-text">Opportunity Closed-won Rate</span>
                        </label>
                        <div className="static-input-group ">
                          <Field
                            min={0}
                            max={100}
                            type="text"
                            decimalPlaces={2}
                            id="calc-closed-won"
                            component={NumberInput}
                            name="opp_closed_won_rate"
                            className="input-text static-right"
                          />
                          <div className="static-content right">%</div>
                        </div>
                      </section>
                      <section className="input-group">
                        <label className="input-label" htmlFor="calc-deal-size">
                          <span className="label-text">Average Deal Size</span>
                        </label>
                        <div className="static-input-group ">
                          <div className="static-content left">$</div>
                          <Field
                            min={0}
                            type="text"
                            decimalPlaces={2}
                            id="calc-deal-size"
                            component={NumberInput}
                            name="average_deal_size"
                            className="input-text static-left"
                          />
                        </div>
                      </section>
                    </section>
                    <section className="calc-result-wrapper">
                      <section className="calc-result-wrapper-top">
                        <h6 className="calc-result-head">Total spend: {roiData.total_spend}</h6>
                        <p className="calc-result">{roiData.new_revenue} in new revenue</p>
                        <p className="calc-result-desc">
                          This equals {roiData.roi}x return on investment (ROI), with {roiData.new_opp_per_rep} new{" "}
                          {pluralize("opportunity", roiData.new_opp_per_rep)} per sales rep per month
                        </p>
                      </section>

                      <section className="calc-result-wrapper-bottom calc-result-cta">
                        <button type="submit" className="button" disabled={hasValidationErrors || submitting}>
                          Calculate
                        </button>
                        <button
                          type="button"
                          onClick={handlePricingModal}
                          className="button is-outlined"
                          disabled={hasValidationErrors || submitting}
                        >
                          Email This to Me
                        </button>
                      </section>
                    </section>
                  </section>
                </form>
              )}
            />
          </section>
        </section>
      </section>
    </>
  );
};

export default RevenueCalculator;
