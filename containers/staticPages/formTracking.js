import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import Stats from "../../components/layout/static/stats";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import qualityImage from "../../public/images/quality.svg";
import SignupCta from "../../components/layout/static/signupCta";
import avatarUsersImage from "../../public/images/avatar-users.png";
import Testimonial from "../../components/layout/static/testimonial";
import formTrackingImage from "../../public/images/form-tracking.jpg";
import Integrations from "../../components/layout/static/integrations";
import ResourceSection from "../../components/layout/static/resourceSection";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";
import distrobirdFlowchartImage from "../../public/images/distrobird-flowchart.jpg";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;
const pricingPath = getPath("pricingPath").href;

const items = [
  {
    heading: "Centralize your lead database",
    info: "Capture signups on your website or lead magnet submissions with ease, and manage all your leads from one place"
  },
  {
    heading: "Automated campaigns",
    info: "Funnel leads directly from your website into sequences, SMS or call campaigns without lifting a finger"
  },
  {
    heading: "Strike while it’s hot",
    info: "Alert your team when high-value leads sign-up or download collateral from your website. Automatically assign them to reps or add them to on-going campaigns "
  }
];
const features = [
  "Site visitor tracking",
  "Form submission tracking",
  "Rule-based lead qualification",
  "Automated campaign funnels",
  "Multi-channel shared inbox",
  "SMS Messenger forms",
  "Centralized lead database",
  "Collision detection",
  "Site activity alerts",
  "Automated tagging",
  "Analytics & reporting"
];

const FormTracking = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />

      <article className="hero-section mockup section-wrapper">
        <section className="content-wrapper content-wrapper">
          <section className="hero-section-text">
            <h4 className="headline">Form tracking</h4>
            <h6 className="subheading">
              Instantly qualify and funnel leads from your existing forms into sales campaigns
            </h6>

            <Link passHref href={signUpPath}>
              <a className="button is-dark is-large signup-cta">
                <span>Get Started — It’s Free</span>
                <i className="fa fa-chevron-right" />
              </a>
            </Link>
            <p className="login-cta">
              Already using {`${appName}`}?
              <Link passHref href={signInPath}>
                <a href={`${signInPath.as}`}>Login</a>
              </Link>
            </p>
          </section>
          <section className="hero-section-media">
            <Image alt="" className="r-img" src={formTrackingImage} />
          </section>
        </section>
      </article>

      <TrustedCompanies />
      <Stats />

      <section className="feature-showcase-section info-duo section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-info">
            <Image alt="" className="showcase-icon" src={qualityImage} />
            <h5 className="feature-showcase-headline">Qualify Leads in Real-time</h5>
            <p className="feature-showcase-details">
              Configure rules based on the value of form fields like company size, revenues, or industry to help your
              team automate lead qualification. Assign high-value leads to reps who can call them immediately, and send
              low value leads to multi-channel sequences. It’s pure magic
            </p>
          </section>
          <section className="feature-showcase-info">
            <Image width={114} alt="" className="showcase-icon" src={avatarUsersImage} />
            <h5 className="feature-showcase-headline">Enriched Form Submissions</h5>
            <p className="feature-showcase-details">
              Have a simple form that collects only email addresses? No problem.
              {`${appName}`} will automatically enrich every form submission to help your team know exactly who the lead
              is, what company they’re associated with, and how valuable they are to your team
            </p>
          </section>
        </section>
      </section>

      <section className="feature-showcase-section section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-media">
            <Image alt="boxed" className="feature-showcase-img" src={distrobirdFlowchartImage} />
          </section>
          <section className="feature-showcase-info">
            {items.map((item, index) => {
              return (
                <p key={index} className="feature-showcase-details">
                  <svg width={12} height={13} viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                      fill="#000515"
                    />
                  </svg>
                  <span>
                    <strong className="is-title">{item.heading}</strong>
                    {item.info}
                  </span>
                  <br />
                </p>
              );
            })}
            <div className="feature-showcase-btn-container">
              <Link passHref href={pricingPath}>
                <a className="button is-large is-black feature-showcase-btn">See pricing</a>
              </Link>
            </div>
          </section>
        </section>
      </section>

      <section className="features-group-section section-wrapper">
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
                      fill="#000515"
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

FormTracking.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default FormTracking;
