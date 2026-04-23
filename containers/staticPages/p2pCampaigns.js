import Link from "next/link";
import { useMemo } from "react";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import lockImage from "../../public/images/lock.svg";
import globeImage from "../../public/images/globe.svg";
import Stats from "../../components/layout/static/stats";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import swingBallImage from "../../public/images/swing-ball.png";
import SignupCta from "../../components/layout/static/signupCta";
import foldedArmsImage from "../../public/images/folded-arms.png";
import blackBubbleImage from "../../public/images/black-bubble.svg";
import Testimonial from "../../components/layout/static/testimonial";
import holdingPhoneImage from "../../public/images/holding-phone.png";
import Integrations from "../../components/layout/static/integrations";
import campaignsScreenImage from "../../public/images/campaigns-screen.jpg";
import ResourceSection from "../../components/layout/static/resourceSection";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";
import campaignsFlowchartImage from "../../public/images/campaigns-flowchart.jpg";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;
const pricingPath = getPath("pricingPath").href;

const items = [
  {
    heading: "TCPA Compliant",
    info: "​​Build trust with your audience without sacrificing speed. Create manual or automated campaigns and assign it to hundreds of reps with ease.",
    image: {
      link: globeImage,
      alt: "TCPA Compliant"
    }
  },
  {
    heading: "Conversational SMS Marketing",
    info: "Cut through the email noise with hyper segmented SMS campaigns that gets a response.",
    image: {
      link: blackBubbleImage,
      alt: "Conversational"
    }
  },
  {
    heading: "Unlock Growth",
    info: " SMS is the most important growth channel your company is missing out on. Drive unprecedented revenues using personalized text messages.",
    image: {
      link: lockImage,
      alt: "unlocked growth"
    }
  }
];

const features = [
  "Automated SMS campaigns",
  "Multi-channel shared inbox",
  "SMS Messenger",
  "Rules & automation",
  "Canned responses",
  "Collision detection",
  "Snooze conversations",
  "Undo send",
  "Comments & mentions",
  "Internal notes",
  "Automated CSAT surveys",
  "Analytics & reporting",
  "TCPA compliant manual campaigns",
  "Automated issue assignment & load balancing (round-robin, longest Idle time, simultaneous routing)"
];

const howWeUseSMS = [
  "Prospect follow-ups",
  "Meeting scheduling & confirmation",
  "Customer on-boarding",
  "Product usage tips"
];

const P2PCampaigns = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  const campaigns = useMemo(
    () => [
      `Whether you’re running for an elected office, creating upsell promotions, or sending out renewal notices to your entire customer base; ${appName} allows you to send millions of messages within minutes, not days or weeks`,
      "See the best times to send text messages based on previous campaigns. Compose your message at any time, and schedule it for later delivery to maximize response rates",
      "Build your opt-in list effortlessly using our SMS chat widget. Convert each site visit to an SMS conversation routed to the right Rep"
    ],
    [appName]
  );

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section is-centered has-screenshot section-wrapper">
        <section className="content-wrapper">
          <section className="hero-section-text">
            <p className="tagline">SMS — p2p &amp; campaigns</p>
            <h4 className="headline">Reach 5 or 5 million contacts with scalable SMS campaigns</h4>
            <h6 className="subheading"></h6>
            <Link passHref href={signUpPath}>
              <a type="button" className="button is-dark is-large signup-cta">
                <span>Send a Campaign</span>
              </a>
            </Link>

            <p className="login-cta">
              Already using {`${appName}`}?{" "}
              <Link passHref href={signInPath}>
                <a href={`${signInPath.as}`}>Login</a>
              </Link>
            </p>
          </section>
        </section>
      </article>

      <TrustedCompanies />
      <Stats />

      <section className="hero-section-media section-wrapper has-bg">
        <div className="content-wrapper">
          <Image src={campaignsScreenImage} alt="campaign view" />
        </div>
      </section>

      <section className="magic-steps-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="tagline"></h6>
          <h5 className="section-header">Build better relationships</h5>
          {items.map((item, index) => {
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
              <h3 className="comparison-info-title">3x your response rates on cold outreaches</h3>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">
                  SMS is personal, and cuts through the noise. Prospects are 3 times more likely to respond to SMS
                  follow-ups compared to emails, enabling your team to book more meetings
                </li>
                <li className="comparison-info-list-item">
                  95% of text messages are read within 3 minutes. This means your reps can interact with prospects in
                  real-time, and qualify them faster than ever before
                </li>
                <li className="comparison-info-list-item">
                  Our inbox is designed to help you achieve maximum efficiency; no need to switch between apps or
                  screens. easily toggle between email and SMS so you can stay focused on reaching more prospects in
                  less time
                </li>
              </ul>
            </div>
            <div className="comparison-image-container has-bg has-displacement-left">
              <Image src={holdingPhoneImage} alt="call recordings and transcripts" className="holding phone" />
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container has-bg has-displacement">
              <Image src={swingBallImage} alt="swinging ball" className="feature-showcase-img extended" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Run large scale campaigns</h3>
              <ul className="comparison-info-list-wrapper">
                {campaigns.map((item, index) => {
                  return (
                    <li key={index} className="comparison-info-list-item">
                      {item}
                    </li>
                  );
                })}
              </ul>
              <Link passHref href={pricingPath}>
                <a className="button is-large">
                  <span>See pricing</span>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="feature-showcase-section info-left section-wrapper">
        <section className="content-wrapper notop">
          <section className="feature-showcase-media">
            <Image src={campaignsFlowchartImage} alt="campaigns flowchart" className="feature-showcase-img" />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Stay nimble with faster response time</h5>
            <p className="feature-showcase-details">
              <svg width={12} height={13} viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#000515"
                />
              </svg>
              <span>
                Simplify the way your retention team responds to issues by using the mobile channels customers prefer.
                Send on-boarding notifications by text, or usage tips to ensure won deals stay actively engaged
              </span>
            </p>
            <p className="feature-showcase-details">
              <svg width={12} height={13} viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#000515"
                />
              </svg>
              <span>
                Route low priority inquiry calls to SMS allowing your reps to focus on high-value conversations that are
                likely to generate new revenue
              </span>
            </p>
          </section>
        </section>
      </section>

      <section className="features-group-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="features-group-heading">
            All the features you need to help you get started with SMS engagement
          </h6>
          <section className="features-group-text-wrapper">
            {features.map((item, index) => {
              return (
                <p key={index} className="features-group-text">
                  <svg width={12} height={13} viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                      fill="#d4ebff"
                    />
                  </svg>
                  <span>{item}</span>
                </p>
              );
            })}
          </section>
        </section>
      </section>

      <section className="sign-up-cta-section is-colored blue section-wrapper">
        <section className="content-wrapper has-img pinkish">
          <section className="cta-desc">
            <Image src={foldedArmsImage} className="sized-img" alt="folded arms" />
            <h6 className="cta-desc-heading">How we use SMS at Distrobird</h6>
          </section>
          <section className="cta-btn-wrapper">
            <div className="cta-inner-wrapper">
              {howWeUseSMS.map((item, index) => {
                return (
                  <p key={index} className="cta-desc-text">
                    <svg width={12} height={13} viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                        fill="#1B2027"
                      />
                    </svg>
                    <span>{item}</span>
                  </p>
                );
              })}
            </div>
            <div>
              <a className="button   is-black is-large cta-btn">
                <span>Try it Now — It’s Free</span>
              </a>
            </div>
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

P2PCampaigns.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default P2PCampaigns;
