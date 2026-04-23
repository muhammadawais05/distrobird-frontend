import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import SignupCta from "../../components/layout/static/signupCta";
import Testimonial from "../../components/layout/static/testimonial";
import initialScaleImage from "../../public/images/initial-scale.jpg";
import Integrations from "../../components/layout/static/integrations";
import generateRevenueImage from "../../public/images/generate-revenue.jpg";
import succLeaderboardImage from "../../public/images/succ-leaderboard.jpg";
import ResourceSection from "../../components/layout/static/resourceSection";
import positiveCustomerImage from "../../public/images/positive-customer.jpg";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";
import boxedIllustrationImage from "../../public/images/boxed-illustration.jpg";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;

const features = [
  "Site visitor tracking",
  "Form submission tracking",
  "Smart A/B testing",
  "Outbound dialer",
  "Messenger",
  "Task management",
  "Template performance tracking",
  "Rules & automation",
  "Automated tagging",
  "Custom variables",
  "Positive response detection",
  "Opt-out detection",
  "Analytics & reporting",
  "OOO & automatic replies detection",
  "Do-not-contact domains management",
  "Personalized multi-channel sequences (Email, SMS, voice)",
  "Shared sales inbox for sales@, inquiries@ accounts",
  "CRM & Inbox bi-directional sync",
  "Calendar & appointments (coming soon)"
];

const CustomerSuccess = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />

      <article className="hero-section  section-wrapper">
        <section className="content-wrapper content-wrapper">
          <section className="hero-section-text">
            <h4 className="headline">Land and expand with ease</h4>
            <h6 className="subheading">
              {`${appName}`} streamlines the hand-off between your AEs and success team, so you can generate more
              revenue with the customers you already have
            </h6>
            <Link passHref href={signUpPath}>
              <a className="button is-large signup-cta is-dark rounded-0">
                <span>Get Started — It’s Free</span>
                <i className="fa fa-chevron-right"></i>
              </a>
            </Link>

            <p className="login-cta">
              Already using {`${appName}`}?{" "}
              <Link passHref href={signInPath}>
                <a>Login</a>
              </Link>
            </p>
          </section>
          <section className="hero-section-media">
            <Image src={positiveCustomerImage} className="r-img" alt="" />
          </section>
        </section>
      </article>

      <TrustedCompanies />

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={initialScaleImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Understand what drove the initial sale</h3>
              <p className="comparison-info-text">
                Poor visibility into the journey of current customers makes it impossible to help them succeed. With a
                complete record of every interaction; from first-touch to close, your customer success reps will have a
                clearer view of what drove the initial purchase, and how best to help customers accomplish their goals
                with your product or service
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={generateRevenueImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Generate more expansion revenue</h3>
              <p className="comparison-info-text">
                Extend the lifetime value of current customers by proactively engaging them at the inflection points
                that matter
              </p>
              <div className="feautured-products-btn-container">
                <Link passHref href={signUpPath}>
                  <a className="button is-large feautured-products-btn">
                    <span>Get started — It's free</span>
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
            <div className="comparison-info">
              <h3 className="comparison-info-title">Lifecycle Engagement</h3>
              <p className="comparison-info-text">
                From on-boarding emails, free-to-paid conversion, product upsells, or renewals; {`${appName}`} provides
                all the channels you need to stay on top of your customers' progress and be less reactive
              </p>
            </div>
            <div className="comparison-image-container">
              <Image src={boxedIllustrationImage} alt="" />
            </div>
          </div>
        </div>
      </section>
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={succLeaderboardImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Customer success is not a cost center</h3>
              <p className="comparison-info-text">
                Track the activities of each customer success rep. and hold them accountable for revenue using{" "}
                {`${appName}`}’s built in analytics and leaderboard
              </p>
              <Link passHref href={signUpPath}>
                <a className="button is-large">
                  <span>Get started — it's free</span>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="features-group-section section-wrapper yellow-bg">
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
                      fill="#feb0a5"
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

CustomerSuccess.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default CustomerSuccess;
