import Link from "next/link";
import { useMemo } from "react";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import Stats from "../../components/layout/static/stats";
import dialUiImage from "../../public/images/dial-ui.png";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import voiceImage from "../../public/images/voice-img.jpg";
import cogHandImage from "../../public/images/cog-hand.png";
import growBirdImage from "../../public/images/grow-bird.svg";
import voiceScrnImage from "../../public/images/voice-scrn.jpg";
import jetMotionImage from "../../public/images/jet-motion.jpg";
import SignupCta from "../../components/layout/static/signupCta";
import shakeBlackImage from "../../public/images/shake-black.svg";
import Testimonial from "../../components/layout/static/testimonial";
import Integrations from "../../components/layout/static/integrations";
import CallFeatures from "../../components/layout/static/callFeatures";
import voiceCustomerImage from "../../public/images/voice-customer.jpg";
import voiceFlowChartImage from "../../public/images/voice-flow-chart.png";
import ResourceSection from "../../components/layout/static/resourceSection";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;

const items = [
  {
    heading: "Business phone system",
    info: "An easy to deploy virtual phone system for fast growing small businesses. Built-for-you configurations to help you stay connected with your customers during and outside office hours"
  },
  {
    heading: "Inbound call center",
    info: " Make customer support your competitive advantage. Triage inbound calls to the right reps with flexible rule-based routing"
  },
  {
    heading: "Outbound call center",
    info: "Your sales reps can power through 300+ calls per day without sacrificing quality using our built-in power and preview dialers"
  }
];

const boxes = [
  {
    heading: "Fast Deployment",
    info: "Set up in 5 minutes. No complex on-premise hardware. Start speaking with customers and prospects anywhere in the world immediately.",
    image: {
      link: cogHandImage,
      alt: "better-engagement"
    }
  },
  {
    heading: "Optimized for remote teams",
    info: "A cloud-based phone system that works just as hard from home as it does in the office.",
    image: {
      link: shakeBlackImage,
      alt: "share inbox"
    }
  },
  {
    heading: "Grows With You",
    info: "A scalable phone system for teams of 5 or 5000. Quickly onboard your reps across multiple departments and triage calls to the right agent.",
    image: {
      link: growBirdImage,
      alt: "data-collection"
    }
  }
];

const InboundCallDeflection = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  const phoneLine = useMemo(
    () => [
      {
        heading: "AI voice agent",
        info: `High inbound call volume can overwhelm your team. ${appName}'s AI agent will engage inbound callers via text message and help them complete simple tasks like appointment booking, online ordering etc without the help of your teammates`
      },
      {
        heading: "Call deflection",
        info: "Reduce inbound call volume without sacrificing quality. Deflect low priority calls to chat agents or self-service, so your reps can spend their limited time talking to the customers with the most pressing issues. Increase customer satisfaction while saving up to 70% on your cost per call"
      }
    ],
    [appName]
  );

  const sales = useMemo(
    () => [
      {
        heading: "High-volume outbound calling",
        info: "Automatically create outbound call campaigns from form submissions across your site so leads stop falling through the cracks. Create call tasks based on lead activity on your site, or engagement across email and SMS channels"
      },
      {
        heading: "Automatic local presence",

        info: `${appName} dynamically localizes each phone call to match the country or local area code of the customers you’re trying to reach anywhere in the world`
      },

      {
        heading: "Measure & improve",

        info: "See how each team or teammate is performing. Our built-in leaderboard shows each Rep. how they stack up against their peers to help them level-up"
      }
    ],
    [appName]
  );

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section mockup section-wrapper">
        <section className="content-wrapper content-wrapper">
          <section className="hero-section-text">
            <p className="tagline">voice</p>
            <h4 className="headline">Talk to customers from anywhere in the world.</h4>
            <h6 className="subheading">
              A cloud call-center software designed specifically for sales, support and customer success teams
            </h6>
            <Link passHref href={signUpPath}>
              <a className="button is-dark is-large signup-cta">
                <span>Start Calling — It’s Free </span>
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
            <Image src={voiceImage} className="r-img" alt="" />
            <Image src={dialUiImage} className="floating-img" alt="" />
          </section>
        </section>
      </article>

      <TrustedCompanies />
      <Stats />

      <section className="steps-section section-wrapper no-background">
        <section className="content-wrapper">
          <div className="steps-tabs-media left">
            <Image src={voiceFlowChartImage} alt="voice" />
          </div>
          <div className="steps-tabs-content right">
            <div className="steps-tabs-content-inner-wrapper">
              {items.map((item, index) => {
                return (
                  <div key={index} className="steps-tabs">
                    <h5 className="steps-heading">{item.heading}</h5>
                    <p className="steps-text-content">{item.info}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </section>
      <section className="magic-steps-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="tagline">
            SDR<span>s</span>, Ae<span>s</span> &amp; Account managers
          </h6>
          <h5 className="section-header">A modern phone system that let’s you spend more time on what matters</h5>
          {boxes.map((item, index) => {
            return (
              <section key={index} className="magic-step-card">
                <div className="magic-step-icon-container">
                  <Image src={item.image.link} alt={item.image.alt} className="magic-step-icon" />
                </div>
                <h6 className="magic-step-heading">{item.heading}</h6>
                <p className="magic-step-info">{item.info}</p>
              </section>
            );
          })}
        </section>
      </section>
      <section className="mockup-section section-wrapper">
        <section className="content-wrapper">
          <h5 className="section-header">Start speaking with customers and prospects</h5>
          <Link passHref href={signUpPath}>
            <a className="button is-dark is-large">Get your business phone number</a>
          </Link>
          <Image alt="campaign view" className="mockup-media" src={voiceScrnImage} />
        </section>
      </section>
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper">
          <div className="comparison-body">
            <div className="comparison-info">
              <h3 className="comparison-info-title">Unburden the phone line &amp; improve customer satisfaction</h3>
              <ul className="comparison-info-list-wrapper">
                {phoneLine.map((item, index) => {
                  return (
                    <li key={index} className="comparison-info-list-item">
                      <span>
                        <strong>{item.heading}</strong>
                        <p>{item.info}</p>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="comparison-image-container">
              <Image className="feature-showcase-img" src={voiceCustomerImage} alt="call recordings and transcripts" />
            </div>
          </div>
        </div>
      </section>
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={jetMotionImage} alt="jet in motion" className="feature-showcase-img" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Turbo-charge sales &amp; revenue growth</h3>
              <ul className="comparison-info-list-wrapper">
                {sales.map((item, index) => {
                  return (
                    <li key={index} className="comparison-info-list-item">
                      <span>
                        <strong>{item.heading}</strong>
                        <p>{item.info}</p>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <CallFeatures />
      <Integrations />
      <Testimonial />
      <ResourceSection posts={posts} />
      <SignupCta buttonText="Get Started &mdash; It's free" />
      <Footer />
    </>
  );
};

InboundCallDeflection.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default InboundCallDeflection;
