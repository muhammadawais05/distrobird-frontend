import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import teamImage from "../../public/images/team-img.png";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import revenueImage from "../../public/images/revenue.jpg";
import RevenueCalculator from "./pricing/revenueCalculator";
import SignupCta from "../../components/layout/static/signupCta";
import salesQuotaImage from "../../public/images/sales-quota.jpg";
import Testimonial from "../../components/layout/static/testimonial";
import Integrations from "../../components/layout/static/integrations";
import dealConcludedImage from "../../public/images/deal-concluded.jpg";
import problemSolutionImage from "../../public/images/problem-solution.jpg";
import ResourceSection from "../../components/layout/static/resourceSection";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";
import distrobirdFlowchartImage from "../../public/images/distrobird-flowchart.jpg";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;
const campaignSequencePath = getPath("campaignSequencePath").href;

const features = [
  "Inbound lead capture & form tracking",
  "Personalized multi-channel sequences (Email, SMS, voice)",
  "Smart A/B testing",
  "Outbound dialer",
  "Messenger",
  "Shared sales inbox for sales@, inquiries@ accounts",
  "Task management",
  "Template performance tracking",
  "Calendar & appointments (coming soon)",
  "Pipeline management & forecasting (coming soon)",
  "CRM & Inbox bi-directional sync",
  "Rep. activity tracking",
  "Automated tagging",
  "Custom variables",
  "Positive response detection",
  "OOO and automatic replies detection",
  "Opt-out detection",
  "Do-not-contact domains management",
  "Analytics & reporting"
];

const Sales = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section mockup section-wrapper">
        <section className="content-wrapper content-wrapper">
          <section className="hero-section-text">
            <h4 className="headline">Everything you need to execute on your selling activities</h4>
            <h6 className="subheading">
              Stay organized with a shared inbox, automate multi-channel sequences and call prospects all from one
              console
            </h6>
            <Link passHref href={signUpPath}>
              <a className="button is-dark is-large signup-cta">
                <span>Get Started &mdash; It’s Free</span>
              </a>
            </Link>
            <p className="login-cta">
              Already using {`${appName}`}?{" "}
              <Link passHref href={signInPath}>
                <a href={`${signInPath.as}`}>Login</a>
              </Link>
            </p>
          </section>
          <section className="hero-section-media">
            <Image src={dealConcludedImage} className="r-img" alt="" />
          </section>
        </section>
      </article>

      <TrustedCompanies />

      <section className="steps-section section-wrapper no-background">
        <section className="content-wrapper">
          <div className="steps-tabs-media left">
            <Image src={problemSolutionImage} alt="voice" />
          </div>
          <div className="steps-tabs-content right">
            <div className="steps-tabs-content-inner-wrapper">
              <div className="steps-tabs">
                <h5 className="steps-heading">The Problem</h5>
                <p className="steps-text-content">
                  Typical email “automation” software tools dump every other essential task on your sales team once a
                  contact replies. This means your reps are still spending 10-15 hours each week wading through
                  non-actionable messages from low-value prospects, and manually logging tasks while the software takes
                  a break. Enter
                  {`${appName}`}
                </p>
              </div>
              <div className="steps-tabs">
                <h5 className="steps-heading">The Solution</h5>
                <p className="steps-text-content">
                  {`${appName}`} starts by funneling inbound leads from your website into relevant multi-channel
                  sequences based on prospect characteristics. Our AI-driven platform takes automation beyond the
                  initial sequence reply by sending prospects down new sequence paths based on their response to the
                  initial outreach or automated follow-ups and/or site visit interactions
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={distrobirdFlowchartImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">More productivity, less work</h3>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">
                  Automatically call trial signups or inbound leads, send cold prospects to a new workflow based on the
                  content of their email or SMS response
                </li>
                <li className="comparison-info-list-item">
                  Auto add uninterested leads to a nurturing sequence, or an exclusion list, so your team can focus on
                  activities that push new deals forward, not manual tasks
                </li>
              </ul>
              <div className="feautured-products-btn-container">
                <Link passHref href={signUpPath}>
                  <a className="button is-large is-black feautured-products-btn">
                    <span>Send a Campaign — It’s Free </span>
                  </a>
                </Link>
                <Link passHref href={campaignSequencePath}>
                  <a className="text-black">
                    <strong>See all features</strong>
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={salesQuotaImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Meet your monthly or quarterly quota consistently</h3>
              <p className="comparison-info-text">
                {`${appName}`} is designed to save reps 1-2 hours per day by helping them prioritize what opportunities
                to focus on, and syncing with your CRM automatically
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-info">
              <h3 className="comparison-info-title">Make collaboration your secret weapon</h3>
              <p className="comparison-info-text">
                New Reps unsure of how to respond to an objection can quickly @mention a teammate or manager to get
                instant help, reducing your ramp up time by 30%
              </p>
            </div>
            <div className="comparison-image-container">
              <Image src={teamImage} alt="" />
            </div>
          </div>
        </div>
      </section>
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image alt="" src={revenueImage} />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Close more deals faster</h3>
              <p className="comparison-info-text">
                Features are great, and we have lots of it. What really matters to you though is making sure that reps
                are closing deals faster
              </p>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">
                  Retain 50% more trial signups with proactive lead engagement via email, SMS or calls
                </li>
                <li className="comparison-info-list-item">Increase your outbound response rates by 35%</li>
                <li className="comparison-info-list-item">Achieve 15% lift in your email-to-demo conversion</li>
                <li className="comparison-info-list-item">Save 10 hours per week by doing less manual work</li>
              </ul>
              <Link passHref href={`${signUpPath}#roi-calculator`}>
                <a className="button is-large">
                  <span>Get Started </span>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RevenueCalculator />
      <section className="features-group-section section-wrapper spaceontop">
        <section className="content-wrapper">
          <h6 className="features-group-heading">
            All the features you need to help each sales rep produce at the output of 10 reps
          </h6>
          <section className="features-group-text-wrapper">
            {features.map((item, index) => {
              return (
                <p key={index} className="features-group-text">
                  <svg width={12} height={13} viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                      fill="#B5D0E6"
                    />
                  </svg>
                  <span>{item}</span>
                </p>
              );
            })}
          </section>
        </section>
      </section>
      <Integrations />
      <Testimonial />
      <ResourceSection posts={posts} />
      <SignupCta buttonText="Get Started &mdash; It's free" />
      <Footer />
    </>
  );
};

Sales.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Sales;
