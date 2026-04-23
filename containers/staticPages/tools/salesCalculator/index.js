import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { withRouter } from "next/router";
import { useState, useRef, useEffect } from "react";

import RelatedTools from "../relatedTools";
import getPath from "../../../../config/url";
import LeftSideCalculator from "./leftSideCalculator";
import { parse422Errors } from "../../../../lib/object";
import RightSideCalculator from "./rightSideCalculator";
import { FORM_WITH_VALUES } from "../../../../config/form";
import Footer from "../../../../components/layout/static/footer";
import Header from "../../../../components/layout/static/header";
import useAppName from "../../../../components/hooks/useAppName";
import calculateSales from "../../../../actions/tools/calculateSales";
import SignupCta from "../../../../components/layout/static/signupCta";
import asyncValidate from "../../../../actions/utilities/asyncValidate";
import Testimonial from "../../../../components/layout/static/testimonial";
import ResourceSection from "../../../../components/layout/static/resourceSection";

const SalesCalculator = ({ auth, posts, online, router, asyncValidate, calculateSales, organizationStat }) => {
  const appName = useAppName();

  const finalForm = useRef();
  const [result, setResult] = useState();
  const [error, setError] = useState(false);
  const [isAsyncValidatingEmail, setIsAsyncValidatingEmail] = useState(false);

  const setIsAsyncValidatingEmailState = (validating) => {
    if (isAsyncValidatingEmail !== validating) {
      setIsAsyncValidatingEmail(validating);
    }
  };

  const onClickReset = () => {
    finalForm.current.reset();
    setResult(undefined);
  };

  const calculateResult = (data) => {
    const sell = (data.income / (data.average_deal * (data.commission_rate / 100.0))) * data.average_deal;
    const customers = data.income / (data.average_deal * (data.commission_rate / 100.0));
    const prospects = (customers * 10.0) / data.number_of_prospects;

    const calculatedData = {
      ...data,
      sell,
      customers,
      prospects,
      email: data.email,
      earn: data.income,
      weeks: data.number_of_weeks
    };

    setResult(calculatedData);
  };

  const submit = (values) => {
    const data = {
      email: values.email,
      income: +values.income,
      average_deal: +values.average_deal,
      commission_rate: +values.commission_rate,
      number_of_weeks: +values.number_of_weeks,
      number_of_prospects: +values.number_of_prospects
    };
    calculateResult(data);
    return calculateSales(result)
      .then((res) => {})
      .catch((err) => parse422Errors(err, setError));
  };

  const onEmailBlur = (e, onAsyncValidation) => {
    const email = e.target.value.trim();

    // Please run async validations only if there is a text input
    if (email.length) {
      onAsyncValidation({ asyncValidating: true });

      asyncValidate(getPath("validateEmail").as, { email }).then((response) => {
        if (response.valid === false) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Enter a valid email ."
          });
        } else if (response.success) {
          const asyncErrorMessage = response.response.reason?.length
            ? response.response.did_you_mean
              ? `Did you mean ${response.response.did_you_mean}`
              : "Email is invalid"
            : "";
          onAsyncValidation({
            asyncErrorMessage,
            asyncValidating: !!asyncErrorMessage
          });
        } else {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Sorry, we could not validate email."
          });
        }
      });
    } else {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false
      });
    }
  };

  useEffect(() => {
    if (router.query.req) {
      const data = {};
      const values = router.query.req.split("|");
      const {
        current: { change }
      } = finalForm;
      change("weekly_check", values[0] === "true");
      ["", "income", "average_deal", "commission_rate", "number_of_weeks", "number_of_prospects"].forEach(
        (field, idx) => {
          if (idx) {
            change(field, values[idx]);
            data[field] = parseFloat(values[idx]);
          }
        }
      );
      calculateResult(data);
    }
  }, [router.query.req]);

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <main>
        <article className="hero-section is-centered section-wrapper">
          <section className="content-wrapper">
            <section className="hero-section-text">
              <p className="tagline">Customer engagement platform</p>
              <h4 className="headline shorter">Sales calculator</h4>
              <h6 className="subheading extended">
                By adding your goals and calculating your win ratio – how many times you hear “no” to get a “yes” –
                you’ll reveal what your sales pipeline and to-do list should look like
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
          render={({ form, errors, values, submitting, handleSubmit, hasValidationErrors }) => {
            finalForm.current = form;

            return (
              <form onSubmit={handleSubmit}>
                <section className="calc-section section-wrapper">
                  <div className="content-wrapper">
                    <div className="calc-container">
                      <LeftSideCalculator
                        form={form}
                        online={online}
                        errors={errors}
                        values={values}
                        submitting={submitting}
                        onEmailBlur={onEmailBlur}
                        handleSubmit={handleSubmit}
                        asyncValidate={asyncValidate}
                        hasValidationErrors={hasValidationErrors}
                        isAsyncValidatingEmail={isAsyncValidatingEmail}
                        setIsAsyncValidatingEmailState={setIsAsyncValidatingEmailState}
                      />
                      <RightSideCalculator values={values} result={result} onClickReset={onClickReset} />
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
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withRouter(connect(null, { asyncValidate, calculateSales })(SalesCalculator));
