import Link from "next/link";
import { useMemo } from "react";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import Stats from "../../components/layout/static/stats";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import profilesImage from "../../public/images/profiles.png";
import webChatImage from "../../public/images/web-chat-img.jpg";
import webchatUiImage from "../../public/images/webchat-ui.png";
import levitationImage from "../../public/images/levitation.png";
import SignupCta from "../../components/layout/static/signupCta";
import shakeMixedImage from "../../public/images/shake-mixed.svg";
import bubbleMixedImage from "../../public/images/bubble-mixed.svg";
import Testimonial from "../../components/layout/static/testimonial";
import Integrations from "../../components/layout/static/integrations";
import dataCollectionImage from "../../public/images/data-collection.svg";
import ResourceSection from "../../components/layout/static/resourceSection";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";
import illustrationProductionImage from "../../public/images/illustration-production.png";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;
const campaignSequencePath = getPath("campaignSequencePath").href;

const boxes = [
  {
    heading: "Better engagement",
    info: "Stay connected with site visitors long after they leave your website. Convert each visit to an SMS conversation routed to the right rep ",
    image: {
      link: bubbleMixedImage,
      alt: "better-engagement"
    }
  },
  {
    heading: "Shared inbox",
    info: "Collaborate as a team on customer issues for faster resolution. Use comments and @mentions to bring in relevant teammates and domain experts into any conversation ",
    image: {
      link: shakeMixedImage,
      alt: "share inbox"
    }
  },
  {
    heading: "Effortless data collection",
    info: "Remove the guess work around identifying site visitors. Each conversation begins with the site visitor’s name and phone number so your team can focus on solving their problems ",
    image: {
      link: dataCollectionImage,
      alt: "data-collection"
    }
  }
];

const features = [
  "SMS messenger",
  "Multi-channel shared inbox",
  "Rules & automation",
  "Canned responses",
  "Automated CSAT surveys",
  "Collision detection",
  "Snooze conversations",
  "Undo send",
  "Comments & mentions",
  "Internal notes",
  "Analytics & reporting",
  "Automated issue assignment & load balancing (round-robin, longest Idle time, simultaneous routing)"
];

const WebChat = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  const roi = useMemo(
    () => [
      {
        heading: "Higher visitor-to-paid conversion",
        info: `Know when prospects in your CRM or ${appName} sequences visit your site so reps can engage them while the opportunity is hot`
      },
      {
        heading: "Detailed segmentation",
        info: " Automatically segment site visitors into target audiences based on their attributes, e.g. location, size, revenue, etc., or by their level of engagement with your site and marketing materials"
      }
    ],
    [appName]
  );

  const items = useMemo(
    () => [
      {
        heading: "Increased Productivity",
        info: `Handle 50% more tickets compared to any other channel with ${appName} messenger Quicker Resolutions`
      },
      {
        heading: "Quicker Resolutions",
        info: " Reduce your first-response-time by nearly 65% without sacrificing quality"
      },
      {
        heading: "Higher Customer Satisfaction",
        info: "Faster response time equals happier customers. Double your CSAT by being available to your customers even after they leave your website"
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
            <p className="tagline">Web chat</p>
            <h4 className="headline">Turn website visitors into customers</h4>
            <h6 className="subheading">Provide your customers and site visitors with scalable real-time support</h6>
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
            <Image src={webChatImage} className="r-img" alt="" />
            <Image alt="" className="floating-img" src={webchatUiImage} />
          </section>
        </section>
      </article>

      <TrustedCompanies />
      <Stats />

      <section className="steps-section section-wrapper no-background">
        <section className="content-wrapper">
          <div className="steps-tabs-media left">
            <Image src={illustrationProductionImage} alt="production" />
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
          <h5 className="section-header">Make customer support your competitive advantage</h5>

          {boxes.map((item, index) => {
            return (
              <section key={index} className="magic-step-card">
                <div className="magic-step-icon-container">
                  <Image src={item.image.link} className="magic-step-icon" alt={item.image.alt} />
                </div>
                <h6 className="magic-step-heading">{item.heading}</h6>
                <p className="magic-step-info">{item.info}</p>
              </section>
            );
          })}
        </section>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-info">
              <h3 className="comparison-info-title">Rich visitor profiles</h3>
              <p className="comparison-info-text">
                <strong className="is-title">Higher visitor-to-paid conversion</strong>
                Get an enriched profile of individuals and businesses visiting your website; see where they’ve come
                from, the pages they’re viewing in real-time, and map their entire path across your website or
                application
              </p>
            </div>
            <div className="comparison-image-container">
              <Image src={profilesImage} alt="profiles" className="feature-showcase-img" />
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={levitationImage} alt="increasing" className="feature-showcase-img" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Increase your messaging ROI</h3>
              <ul className="comparison-info-list-wrapper">
                {roi.map((item, index) => {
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
              <Link passHref href={campaignSequencePath}>
                <a type="button" className="button is-large">
                  <span>Learn more about sequences</span>
                </a>
              </Link>
            </div>
          </div>
        </div>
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

WebChat.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default WebChat;
