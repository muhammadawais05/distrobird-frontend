import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { withRouter } from "next/router";
import { useState, useRef, useEffect } from "react";

import RelatedTools from "../relatedTools";
import LeftSideCalculator from "./leftSideCalculator";
import RightSideCalculator from "./rightSideCalculator";
import { FORM_WITH_VALUES } from "../../../../config/form";
import Footer from "../../../../components/layout/static/footer";
import Header from "../../../../components/layout/static/header";
import useAppName from "../../../../components/hooks/useAppName";
import SignupCta from "../../../../components/layout/static/signupCta";
import Testimonial from "../../../../components/layout/static/testimonial";
import ResourceSection from "../../../../components/layout/static/resourceSection";
import calculateCompensation from "../../../../actions/tools/calculateCompensation";
import { calculateCommission, calculateQuotaB, calculateVariableCompensationA } from "./salesCompensationCalcs";

const quotas = [
  {
    label: "Monthly Quota",
    value: 12
  },
  {
    label: "Quaterly Quota",
    value: 4
  },
  {
    label: "Yearly Quota",
    value: 1
  }
];

const commissions = [
  {
    label: "Monthly Commission",
    value: 12
  },
  {
    label: "Quaterly Commission",
    value: 4
  },
  {
    label: "Yearly Commission",
    value: 1
  }
];

const SalesCalculator = ({ auth, posts, router, online, organizationStat, calculateCompensation }) => {
  const appName = useAppName();

  const finalForm = useRef();

  const [series, setSeries] = useState([0, 0]);
  const [canShare, setCanShare] = useState(false);
  const [commission, setCommission] = useState(0);
  const [currentTab, setCurrentTab] = useState(0);

  const formInitialValues = useRef({
    quota_size: quotas[0],
    commission_size: commissions[0]
  });

  const onQuotaSizeChange = (val) => {
    const { values } = finalForm.current.getState();
    const newCommission = commissions.find((comm) => comm.value === val.value);
    finalForm.current.change("commission_size", newCommission);

    if (currentTab === 0) {
      const variableComp = calculateVariableCompensationA(values.quota, val.value, values.commission_rate);
      finalForm.current.change("variable_comp", variableComp.toFixed(2));
      setSeries([variableComp || 0, parseFloat(values.base_salary) || 0]);

      const ote = variableComp + parseFloat(values.base_salary || 0);
      finalForm.current.change("ote", ote.toFixed(2));
    } else if (currentTab === 1) {
      const quota = calculateQuotaB(values.quota, values.quota_size.value, val.value);
      finalForm.current.change("quota", quota.toFixed(2));

      const comm = calculateCommission(quota, values.commission_rate);
      setCommission(comm);
    } else if (currentTab === 2) {
      const commissionRate =
        (parseFloat(values.commission_rate || 0) / (12 / parseFloat(values.quota_size.value || 0))) *
        (12 / parseFloat(val.value));
      finalForm.current.change("commission_rate", commissionRate.toFixed(2));

      const comm = calculateCommission(values.quota, commissionRate);
      setCommission(comm);
    }
    finalForm.current.change("quota_size", val);
  };

  const onCommissionSizeChange = (val) => {
    const { values } = finalForm.current.getState();
    const newQuotaSize = quotas.find((quota) => quota.value === val.value);

    if (currentTab === 1) {
      const quota = calculateQuotaB(values.quota, values.quota_size.value, val.value);
      finalForm.current.change("quota", quota.toFixed(2));

      const comm = calculateCommission(quota, values.commission_rate);
      setCommission(comm);
    }
    finalForm.current.change("quota_size", newQuotaSize);
    finalForm.current.change("commission_size", val);
  };

  const onClickReset = () => {
    finalForm.current.reset();
    setSeries([0, 0]);
    setCommission(0);
    setCanShare(false);
    setCurrentTab(0);
  };

  useEffect(() => {
    if (router.query.req) {
      const values = router.query.req.split("|").map((value) => parseFloat(value));
      const {
        current: { change }
      } = finalForm;

      ["", "quota", "commission_rate", "variable_comp", "base_salary", "ote"].forEach((field, idx) => {
        if (idx) change(field, values[idx]);
      });

      setCommission(values[7]);
      setSeries([values[3], values[4]]);

      change(
        "quota_size",
        quotas.find((quota) => quota.value === parseFloat(values[0]))
      );

      change(
        "commission_size",
        commissions.find((comm) => comm.value === parseFloat(values[6]))
      );
    }
  }, [router.query.req]);

  const submit = (values) => {
    const data = {
      ...values,
      commission,
      commission_size: values.commission_size.label,
      quota_size: values.quota_size.label,
      commission_breakdown: {
        for_rep: commission,
        for_company: Math.abs(commission - values.quota)
      }
    };
    return calculateCompensation(data)
      .then((res) => {
        setCanShare(true);
        console.log(res);
      })
      .catch((err) => console.log(err));
  };

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <main>
        <article className="hero-section is-centered section-wrapper">
          <section className="content-wrapper">
            <section className="hero-section-text">
              <p className="tagline">Customer engagement platform</p>
              <h4 className="headline shorter">Sales Compensation Calculator</h4>
              <h6 className="subheading extended">
                Generating quotas, commission rates, and on-target earnings can be a bit of a chore, especially with all
                the different formulas and variables. We want to make it as easy as possible for anyone to figure out
                how to pay salespeople with this Sales Compensation Calculator tool
              </h6>
              <a className="button is-large">
                <span>Speak to Enterprise Sales</span>
                <i className="fa fa-chevron-right" />
              </a>
            </section>
          </section>
        </article>

        <Form
          onSubmit={submit}
          subscription={FORM_WITH_VALUES}
          initialValues={formInitialValues.current}
          render={({ form, errors, values, submitting, handleSubmit, hasValidationErrors }) => {
            finalForm.current = form;

            return (
              <form onSubmit={handleSubmit}>
                <section className="calc-section section-wrapper">
                  <div className="content-wrapper">
                    <div className="calc-container">
                      <LeftSideCalculator
                        form={form}
                        quotas={quotas}
                        online={online}
                        errors={errors}
                        values={values}
                        setSeries={setSeries}
                        setTab={setCurrentTab}
                        currentTab={currentTab}
                        submitting={submitting}
                        setCommission={setCommission}
                        onQuotaSizeChange={onQuotaSizeChange}
                        hasValidationErrors={hasValidationErrors}
                      />
                      <RightSideCalculator
                        form={form}
                        quotas={quotas}
                        series={series}
                        values={values}
                        canShare={canShare}
                        commission={commission}
                        currentTab={currentTab}
                        commissions={commissions}
                        onClickReset={onClickReset}
                        onQuotaSizeChange={onQuotaSizeChange}
                        onCommissionSizeChange={onCommissionSizeChange}
                      />
                    </div>
                  </div>
                </section>
              </form>
            );
          }}
        />

        <RelatedTools />
        <Testimonial />
        <ResourceSection posts={posts} />
        <SignupCta
          body={`Try ${appName} on your own. No demos or calls with our sales team required. Early Stage company? Your first 5,000 emails are on us. Start with a free account.`}
        />
        <Footer />
      </main>
    </>
  );
};

SalesCalculator.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired,
  calculateCompensation: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withRouter(connect(null, { calculateCompensation })(SalesCalculator));
