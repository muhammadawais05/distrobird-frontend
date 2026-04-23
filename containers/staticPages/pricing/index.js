import Link from "next/link";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useState, useCallback } from "react";

import Usage from "./usage";
import getPath from "../../../config/url";
import PricingTable from "./pricingTable";
// import PricingCalculator from "./calculator";
import RevenueCalculator from "./revenueCalculator";
import { useWithSWR } from "../../../components/swr/withSWR";
import Header from "../../../components/layout/static/header";
import Footer from "../../../components/layout/static/footer";
import useAppName from "../../../components/hooks/useAppName";
import SignupCta from "../../../components/layout/static/signupCta";
import Testimonial from "../../../components/layout/static/testimonial";
import { productTierFeaturesHash } from "../../../lib/resourceUtil/billing";
import ResourceSection from "../../../components/layout/static/resourceSection";
import getPlatformFeatureGroups from "../../../actions/platformFeatureGroups/getPlatformFeatureGroups";

const signUpPath = getPath("signUpPath").href;

const PricingPage = ({ posts, auth, online, organizationStat, getPlatformFeatureGroups }) => {
  const appName = useAppName();

  const [frequency, setFrequency] = useState("");

  const baseUrl = useMemo(() => {
    return getPath("platformFeatureGroupsPath").href;
  }, []);

  const fetchOn = useCallback(() => true, []);

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetchOn,
    fetcher: getPlatformFeatureGroups
  });

  const productsHash = useMemo(() => {
    if (!data) return undefined;
    return productTierFeaturesHash(data);
  }, [data]);

  const productAmount = useCallback(
    (productKey, tierKey) => {
      const tierHash = productsHash[productKey].tiers[tierKey];
      if (frequency === "month") {
        return tierHash.amount / 100.0;
      }
      return (tierHash.amount / 100.0) * (12 - (tierHash.restrictions.discount?.[frequency]?.months_free || 0));
    },
    [frequency, productsHash]
  );

  const FAQ = [
    {
      question: "Do you offer a free plan?",
      answer:
        "Yes, Distrobird offers a free tier, no credit card required, but why stop there? With our free plan you have access to Distrobird, but only in a limited capacity."
    },
    {
      question: "Can I import an unlimited number of contacts?",
      answer: "Yes, you can add as many contacts as you want to your Distrobird dashboard. How great is that!"
    },
    {
      question: "Any long-term commitments or contracts?",
      answer:
        "We don't offer any long-term contracts or commitments. You can choose to be billed for our plans monthly or annually."
    },
    {
      question: "I only want to use a certain product. Can I subscribe for it separately?",
      answer:
        "Yes! Each product is highly independent and you could get away with buying them separately, but they are also highly complementary. Their value can be greatly increased by combining them in versatile ways."
    },
    {
      question: "How does Distrobird charge for SMS and calls? ",
      answer:
        "Users are charged for inbound and outbound SMS and calls. Calls are charged per minute while SMS charges are applied per message. You must have enough credit in your Distrobird balance to use the SMS and voice features."
    },
    {
      question: "Can I change or cancel my plan at any time?",
      answer:
        "Absolutely! You can cancel or change your plan at anytime. When you cancel, there are no refunds for unused periods of service. If you’re canceling or downgrading your plan whatever unused balance is left on your current plan will be transferred to your Distrobird credit balance. "
    },
    {
      question: ".",
      answer: ""
    },
    {
      question: "Can I purchase international phone numbers on Distrobird?",
      answer:
        "Yes, Distrobird offers a variety of international phone numbers for you to purchase and expand your international presence."
    },
    {
      question: "Can I use short-codes in Distrobird?",
      answer:
        "Yes, you absolutely can. You can apply to use short-codes on your Distrobird dashboard, fill out the form to get it approved (link)."
    },

    {
      question: ".",
      answer: ""
    },
    {
      question: ".",
      answer: ""
    },
    {
      question: "Can I use Distrobird on my phone when I’m away from my desk?",
      answer: "Not yet, we’re currently developing our mobile app."
    }
  ];

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section is-centered section-wrapper">
        <section className="content-wrapper">
          <section className="hero-section-text">
            <p className="tagline">Customer engagement platform</p>
            <h4 className="headline shorter">Pricing for every stage of your business</h4>
            <h6 className="subheading">Get started in 2 minutes. No demo or credit card required</h6>
            <Link passHref href={signUpPath}>
              <a href={signUpPath} className="button is-black is-large">
                <span>Speak to Enterprise Sales</span>
                <i className="fa fa-chevron-right" />
              </a>
            </Link>
          </section>
        </section>
      </article>
      <PricingTable
        auth={auth}
        online={online}
        frequency={frequency}
        setFrequency={setFrequency}
        productsHash={productsHash}
        productAmount={productAmount}
      />
      <Usage auth={auth} online={online} />
      {/* <PricingCalculator auth={auth} frequency={frequency} productsHash={productsHash} productAmount={productAmount} /> */}
      <RevenueCalculator />

      <section className="faq-section section-wrapper">
        <section className="content-wrapper">
          <h5 className="section-header">FAQ</h5>
          <section className="questions-wrapper">
            {FAQ.map((item, index) => {
              return (
                <article key={index} className="question-block">
                  <header className="question">{item.question}</header>
                  <p className="answer">{item.answer}</p>
                </article>
              );
            })}
          </section>
        </section>
      </section>
      <Testimonial />
      <ResourceSection posts={posts} />
      <SignupCta
        body={`Try ${appName} on your own. No demos or calls with our sales team required. Early Stage company? Your first 5,000 emails are on us. Start with a free account`}
      />
      <Footer />
    </>
  );
};

PricingPage.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  getPlatformFeatureGroups: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getPlatformFeatureGroups })(PricingPage);
