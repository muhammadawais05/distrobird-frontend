import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import localImage from "../../public/images/local.jpg";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import cogHandImage from "../../public/images/cog-hand.png";
import growBirdImage from "../../public/images/grow-bird.svg";
import callWomanImage from "../../public/images/call-woman.jpg";
import SignupCta from "../../components/layout/static/signupCta";
import callCenterImage from "../../public/images/call-center.jpg";
import Testimonial from "../../components/layout/static/testimonial";
import CallFeatures from "../../components/layout/static/callFeatures";
import graphIncreaseImage from "../../public/images/graph-increase.svg";
import voiceCustomerImage from "../../public/images/voice-customer.jpg";
import superFeaturesImage from "../../public/images/super-features.jpg";
import ResourceSection from "../../components/layout/static/resourceSection";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";
import inboundExistingPhoneSystemImage from "../../public/images/inbound-existing-phone-system.jpg";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;
const outboundVoicePath = getPath("outboundVoicePath").href;

const boxes = [
  {
    heading: "Fast Deployment",
    info: " Set up in 5 minutes. No complex on-premise hardware. Start speaking with customers and prospects anywhere in the world immediately ",
    image: {
      link: cogHandImage,
      alt: ""
    }
  },
  {
    heading: "Grows with you",
    info: "A scalable phone system for teams of 5 or 5000. Quickly onboard your reps across multiple departments and triage calls to the right agent based on expertise ",
    image: {
      link: growBirdImage,
      alt: ""
    }
  },
  {
    heading: "Increase productivity",
    info: "Automate as much or as little as you need with rule-based call routing and campaigns. Make your Reps 3x more productive ",
    image: {
      link: graphIncreaseImage,
      alt: ""
    }
  }
];

const CallCenter = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section section-wrapper">
        <section className="content-wrapper content-wrapper">
          <section className="hero-section-text">
            <h4 className="headline">Remote-ready call center software for growing teams</h4>
            <h6 className="subheading">Talk to customers and prospects from anywhere in the world</h6>
            <Link passHref href={signUpPath}>
              <a className="button is-dark is-large signup-cta">
                <span>Start Calling &mdash; It’s Free</span>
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
            <Image src={callWomanImage} className="r-img" alt="" />
          </section>
        </section>
      </article>

      <TrustedCompanies />

      <section className="steps-section section-wrapper no-background">
        <section className="content-wrapper">
          <div className="steps-tabs-media left">
            <Image src={callCenterImage} alt="voice" />
          </div>
          <div className="steps-tabs-content right">
            <div className="steps-tabs-content-inner-wrapper">
              <div className="steps-tabs ">
                <h5 className="steps-heading">Inbound Call Center</h5>
                <p className="steps-text-content">
                  Make customer support your competitive advantage. Triage inbound calls to the right reps with flexible
                  rule-based routing
                </p>
              </div>
              <div className="steps-tabs">
                <h5 className="steps-heading">Outbound Call Center</h5>
                <p className="steps-text-content">
                  Your sales reps can power through 300+ calls per day without sacrificing quality using our built-in
                  power and preview dialers
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>

      <section className="magic-steps-section section-wrapper">
        <section className="content-wrapper lowercase">
          <h5 className="section-header">Collaborate across teams to help resolve customer issues faster</h5>

          {boxes.map((item, index) => {
            return (
              <section key={index} className="magic-step-card">
                <div className="magic-step-icon-container">
                  <Image alt={item.image.alt} src={item.image.link} className="magic-step-icon" />
                </div>
                <h6 className="magic-step-heading">{item.heading}</h6>
                <p className="magic-step-info">{item.info}</p>
              </section>
            );
          })}
        </section>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop nobottom">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={voiceCustomerImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Optimized for remote teams</h3>
              <p className="comparison-info-text">
                A cloud-based phone system that works just as hard from home as it does in the office. All you need is a
                computer, head phones and internet connection
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="steps-section section-wrapper no-background">
        <section className="content-wrapper">
          <div className="steps-tabs-media left">
            <Image src={superFeaturesImage} alt="voice" />
          </div>
          <div className="steps-tabs-content right">
            <div className="steps-tabs-content-inner-wrapper">
              <div className="steps-tabs">
                <h5 className="steps-heading">High-volume outbound calling</h5>
                <p className="steps-text-content">
                  Automatically create outbound call campaigns from form submissions across your site so leads stop
                  falling through the cracks. Create call tasks based on lead activity on your site, or engagement
                  across email and SMS channels
                </p>
              </div>
              <div className="steps-tabs">
                <h5 className="steps-heading">AI Voice Agent</h5>
                <p className="steps-text-content">
                  High inbound call volume can overwhelm your team. {`${appName}`}
                  ’s AI agent will engage inbound callers via text message and help them complete simple tasks like
                  appointment booking, online ordering etc. without the help of your teammates
                </p>
              </div>
              <div className="steps-tabs">
                <h5 className="steps-heading">Call Deflection</h5>
                <p className="steps-text-content">
                  Reduce inbound call volume without sacrificing quality. Deflect low priority calls to chat agents or
                  self-service, so your reps can spend their limited time talking to the customers with the most
                  pressing issues. Increase customer satisfaction while saving up to 70% on your cost per call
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
              <Image src={localImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Automatic local presence</h3>
              <p className="comparison-info-text">
                {`${appName}`} dynamically localizes each phone call to match the country or local area code of the
                customers you’re trying to reach anywhere in the world
              </p>
              <div className="feautured-products-btn-container">
                <Link passHref href={outboundVoicePath}>
                  <a className="button is-large is-outlined feautured-products-btn">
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
            <div className="comparison-info">
              <h3 className="comparison-info-title">Measure &amp; improve</h3>
              <p className="comparison-info-text">
                Track the activities of each customer success rep. and hold them accountable for revenue using{" "}
                {`${appName}`}’s built in analytics and leaderboard
              </p>
            </div>
            <div className="comparison-image-container">
              <Image src={inboundExistingPhoneSystemImage} alt="" />
            </div>
          </div>
        </div>
      </section>

      <CallFeatures bgColor="" />
      <Testimonial />
      <ResourceSection posts={posts} />
      <SignupCta buttonText="Get Started &mdash; It's free" />
      <Footer />
    </>
  );
};

CallCenter.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default CallCenter;
