import Link from "next/link";
import { useMemo } from "react";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import shakeImage from "../../public/images/shake.svg";
import bubbleImage from "../../public/images/bubble.svg";
import Stats from "../../components/layout/static/stats";
import teamImage from "../../public/images/team-img.png";
import delightImage from "../../public/images/delight.svg";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import dualFistImage from "../../public/images/dual-fist.png";
import SignupCta from "../../components/layout/static/signupCta";
import Testimonial from "../../components/layout/static/testimonial";
import Integrations from "../../components/layout/static/integrations";
import ResourceSection from "../../components/layout/static/resourceSection";
import sharedInboxSxrnImage from "../../public/images/shared-inbox-sxrn.jpg";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";
import superchargeWorkflowImage from "../../public/images/supercharge-workflow.png";
import sharedInboxScreenshotImage from "../../public/images/shared-inbox-screenshot.jpg";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;

const items = [
  "Work together as a team on inbound inquiries, and automatically assign messages to the right reps based on context, expertise or seniority",
  "Add comments to every customer event and bring in your teammates with @mentions instead of endless cc’s, bcc’s and forwards",
  "Share knowledge across functional teams to help resolve customer issues or respond to prospect inquiries quickly in a unified inbox — no ticket numbers required"
];

const features = [
  "Multi-channel shared inbox",
  "Messenger",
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

const emailFeatures = [
  "Triage customer requests into multiple shared inboxes based on issue type, customer profile or recent activity on your site",
  "Get a single view of your customers’ interaction with your business across channels and teams, including website activities organized in a chronological timeline",
  "Integrate with the tools you already use to build better workflows for your team"
];

const SharedInbox = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  const boxes = useMemo(
    () => [
      {
        heading: "Unified Inbox",
        info: "Bring all your customer communication channels together in one place — Email, SMS, voice, WhatsApp, or social — so you can meet them where they are",
        image: {
          link: shakeImage,
          alt: "better-engagement"
        }
      },
      {
        heading: "Delightful Customer Experiences",
        info: `Happy customers buy more. ${appName} gives you quick access to your customer’s entire history so you can understand their problems and resolve them with confidence`,
        image: {
          link: delightImage,
          alt: "share inbox"
        }
      },
      {
        heading: "Personalization at Scale",
        info: "Give each customer the personalized experience they deserve without sacrificing speed ",
        image: {
          link: bubbleImage,
          alt: "data-collection"
        }
      }
    ],
    [appName]
  );

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section text-left section-wrapper">
        <section className="content-wrapper">
          <section className="hero-section-text">
            <p className="tagline">shared inbox</p>
            <h4 className="headline">A shared inbox built for sales, support and retention teams</h4>
            <h6 className="subheading">
              Manage multi-channel group inboxes like sales@, support@ or accounts@ in one place
            </h6>
            <Link passHref href={signUpPath}>
              <a className="button is-dark is-large signup-cta">
                <span>Connect an Inbox &mdash; It’s Free</span>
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
            <Image width={586} src={sharedInboxSxrnImage} alt="illustration of a woman breaking a call line" />
          </section>
        </section>
      </article>

      <TrustedCompanies />
      <Stats />

      <section className="magic-steps-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="tagline">Sales , Support, Customer Success, IT &amp; Ops Managers</h6>
          <h5 className="section-header">Collaborate across teams to help resolve customer issues faster</h5>
          {boxes.map((item, index) => {
            return (
              <section key={index} className="magic-step-card no-background">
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

      <section className="mockup-section section-wrapper">
        <section className="content-wrapper">
          <h5 className="section-header">Take our shared inbox for a spin</h5>
          <Link passHref href={signUpPath}>
            <a className="button is-large is-black">Connect an email account — It’s Free</a>
          </Link>

          <Image src={sharedInboxScreenshotImage} alt="campaign view" className="mockup-media" />
        </section>
      </section>

      <section className="comparison-section section-wrapper comparison-section-white">
        <div className="content-wrapper">
          <div className="comparison-body">
            <div className="comparison-info">
              <h3 className="comparison-info-title">Teams that work together, win together</h3>
              <ul className="comparison-info-list-wrapper">
                {items.map((item, index) => {
                  return (
                    <li key={index} className="comparison-info-list-item">
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="comparison-image-container">
              <Image alt="teams" className="feature-showcase-img" src={teamImage} />
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={superchargeWorkflowImage} alt="workflow" className="feature-showcase-img" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Make email your superpower</h3>
              <ul className="comparison-info-list-wrapper">
                {emailFeatures.map((item, index) => {
                  return (
                    <li key={index} className="comparison-info-list-item">
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="features-group-section section-wrapper yellow-bg">
        <section className="content-wrapper flexed-container ">
          <div>
            <Image src={dualFistImage} className="features-group-img" alt="features" />
            <h6 className="features-group-heading">All the features you need to delight your customers</h6>
          </div>
          <section className="features-group-text-wrapper">
            {features.map((item, index) => {
              return (
                <p key={index} className="features-group-text">
                  <svg width={12} height={13} viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                      fill="#0D2481"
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
      {/* <SocialProof /> */}
      <ResourceSection posts={posts} />
      <SignupCta />
      <Footer />
    </>
  );
};

SharedInbox.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default SharedInbox;
