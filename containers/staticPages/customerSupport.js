import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import automationImage from "../../public/images/automation.png";
import SignupCta from "../../components/layout/static/signupCta";
import streamLinedImage from "../../public/images/stream-lined.jpg";
import Testimonial from "../../components/layout/static/testimonial";
import womanSmilingImage from "../../public/images/woman-smiling.jpg";
import featuresMainImage from "../../public/images/features-main.jpg";
import Integrations from "../../components/layout/static/integrations";
import learningCurveImage from "../../public/images/learning-curve.png";
import sharedInboxSxrnImage from "../../public/images/shared-inbox-sxrn.jpg";
import ResourceSection from "../../components/layout/static/resourceSection";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";

const homePath = getPath("homePath").href;
const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;
const pricingPath = getPath("pricingPath").href;

const features = [
  "Multi-channel shared inbox",
  "Inbound voice/call center",
  "SMS web messenger",
  "Unlimited workspaces & teams",
  "SMS messenger",
  "Rules & automation",
  "Canned responses",
  "Collision detection",
  "Snooze conversations",
  "Undo send",
  "Comments & mentions",
  "Internal notes",
  "Automated CSAT surveys",
  "Analytics & reporting",
  "Automated issue assignment & load balancing (round-robin, longest Idle time, simultaneous routing)"
];

const CustomerSupport = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />

      <article className="hero-section section-wrapper">
        <section className="content-wrapper content-wrapper">
          <section className="hero-section-text">
            <h4 className="headline">Create delightful customer experiences</h4>
            <h6 className="subheading">All the tools you need to make customer support your competitive advantage</h6>
            <Link passhref href={signUpPath}>
              <a className="button is-large signup-cta is-dark rounded-0">
                <span>Get Started — It’s Free</span>
                <i className="fa fa-chevron-right" />
              </a>
            </Link>

            <p className="login-cta">
              Already using {`${appName}`}?{" "}
              <Link passhref href={signInPath}>
                <a>Login</a>
              </Link>
            </p>
          </section>
          <section className="hero-section-media">
            <Image src={womanSmilingImage} className="r-img" alt="" />
          </section>
        </section>
      </article>

      <TrustedCompanies />

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image className="feature-showcase-img" alt="call recordings and transcripts" src={featuresMainImage} />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Consolidate your customer support tech stack in one place</h3>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">Shared inbox</li>
                <li className="comparison-info-list-item">Multi-channel sequences &amp; campaigns</li>
                <li className="comparison-info-list-item">SMS web messenger</li>
                <li className="comparison-info-list-item">Outbound dialer &amp;</li>
                <li className="comparison-info-list-item">Inbound call center software</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div>
        <section className="comparison-section comparison-section-white section-wrapper">
          <div className="content-wrapper notop">
            <div className="comparison-body">
              <div className="comparison-image-container">
                <Image src={streamLinedImage} alt="" />
              </div>
              <div className="comparison-info">
                <h3 className="comparison-info-title">Streamlined workflow, Zero bloat</h3>
                <p className="comparison-info-text">
                  With {`${appName}`}, you get a single view of your customers’ interaction with your business across
                  channels and teams, including website activities organized in a chronological timeline so your team
                  can provide the world-class service customers deserve
                </p>
                <div className="feautured-products-btn-container">
                  <Link passHref href={homePath}>
                    <a className="button is-large feautured-products-btn is-outlined">
                      <span>See all features</span>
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
                <Image src={learningCurveImage} alt="" />
              </div>
              <div className="comparison-info">
                <h3 className="comparison-info-title">No learning curve</h3>
                <p className="comparison-info-text">
                  {`${appName}`} extends the familiarity of email clients to every other channel your customers engage
                  with; SMS, voice, and social. This means you can onboard your team and deploy in minutes, not days
                </p>
                <div className="feautured-products-btn-container">
                  <Link passHref href={signUpPath}>
                    <a className="button is-large is-black feautured-products-btn">
                      <span>Try it now — it's free</span>
                    </a>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="comparison-section comparison-section-white section-wrapper">
          <div className="content-wrapper notop">
            <div className="comparison-body">
              <div className="comparison-info">
                <h3 className="comparison-info-title">Tickets are impersonal &amp; outdated</h3>
                <p className="comparison-info-text">
                  Customers want to be treated like people, not numbers in a queue. Our shared inbox puts the customer
                  front and center. In addition to the chronological timeline we help you create, each contact data is
                  automatically enriched so your team knows exactly who they’re talking to, and how to keep them
                  delighted
                </p>
              </div>
              <div className="comparison-image-container">
                <Image src={sharedInboxSxrnImage} alt="" />
              </div>
            </div>
          </div>
        </section>
        <section className="comparison-section comparison-section-white section-wrapper">
          <div className="content-wrapper notop">
            <div className="comparison-body info-right">
              <div className="comparison-image-container">
                <Image src={automationImage} alt="" />
              </div>
              <div className="comparison-info">
                <h3 className="comparison-info-title">Get more done with automation</h3>
                <p className="comparison-info-text">
                  With {`${appName}`}’s rule engine, you can create automated sequences targeting customers at every
                  stage of your pipeline. From new website visitors, inactive leads, or customers with low CSAT numbers,
                  you can rest easy knowing they won't fall through the cracks
                </p>
                <Link passHref href={`${pricingPath}#roi-calculator`}>
                  <a className="button is-large is-outlined">
                    <span>Calculate your ROI </span>
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="features-group-section pinkish-bg section-wrapper">
        <section className="content-wrapper">
          <h6 className="features-group-heading">
            All the features you need to make customer support your competitive advantage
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

CustomerSupport.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default CustomerSupport;
