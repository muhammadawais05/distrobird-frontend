import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import Stats from "../../components/layout/static/stats";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import uniWorkImage from "../../public/images/uni-work.svg";
import suitcaseImage from "../../public/images/suitcase.svg";
import workspaceImage from "../../public/images/workspace.svg";
import tradeshowImage from "../../public/images/tradeshow.png";
import SignupCta from "../../components/layout/static/signupCta";
import Testimonial from "../../components/layout/static/testimonial";
import Integrations from "../../components/layout/static/integrations";
import campaignsFlowImage from "../../public/images/campaigns-flow.jpg";
import campaignsScreenImage from "../../public/images/campaigns-screen.jpg";
import ResourceSection from "../../components/layout/static/resourceSection";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";
import illustrationCampaignsImage from "../../public/images/illustration-campaigns.jpg";
import inboundExistingPhoneSystemImage from "../../public/images/inbound-existing-phone-system.jpg";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;

const items = [
  {
    heading: "Prospect",
    info: "Automatically funnel inbound leads from your app into the right sequences based on company or lead characteristics."
  },
  {
    heading: "Engage",
    info: " Build complex multi-channel cadences that move prospects closer to a sale based on the content of their engagement."
  },
  {
    heading: "Close",
    info: "Land & expand with ease using automated campaigns based on the app activity or inactivity of your existing customers."
  }
];

const boxes = [
  {
    heading: "Unified workspace",
    info: "All your SDR & AE activities in one place. Capture inbound prospects, engage cold leads, book meetings, update your pipeline all from a single view. ",
    image: {
      link: uniWorkImage,
      alt: "better-engagement"
    }
  },
  {
    heading: "Outreach automation",
    info: "Automate as much, or as little as you want. Send inbound leads to sequences, auto tag responses based on the content, and move prospects to new workflows based on those tags.",
    image: {
      link: workspaceImage,
      alt: "share inbox"
    }
  },
  {
    heading: "Stay organized",
    info: "Filter prospects based on custom attributes, email opens or responses. Create manual tasks to help you re-engage leads at the right time.",
    image: {
      link: suitcaseImage,
      alt: "data-collection"
    }
  }
];

const onboard = [
  "Gain complete visibility into each rep’s activities, and how they stack up against their colleagues",
  "Easily replicate winning workflows of your best performing SDRs and AEs across your organization",
  "Automate CRM data sync, manage playbooks, & help each rep on your team become 3x more productive"
];

const quota = [
  "Consolidate your sales & customer engagement tech stack in one place — Multi-channel sequences & campaigns, web messenger, outbound dialer, inbound call center software, shared team inbox and conversation analytics — in a single solution",
  "Discover and eliminate choke points in your sales process to increase revenues",
  "Retain more customers, grow expansion revenue and renewals with automated lifecycle engagement based on your Stripe data"
];

const features = [
  "Inbound lead capture & form tracking",
  "Personalized multi-channel sequences (Email, SMS, voice)",
  "Do-not-contact domains management",
  "Shared sales inbox for sales@, inquiries@ accounts",
  "Smart A/B testing",
  "Outbound dialer",
  "Rules & automation",
  "CRM & Inbox bi-directional sync",
  "Messenger",
  "Analytics & reporting",
  "Rep. activity tracking",
  "Automated tagging",
  "Task management",
  "Template performance tracking",
  "Custom variables",
  "Positive response detection",
  "Calendar & appointments (coming soon)",
  "Pipeline management & forecasting (coming soon)",
  "OOO and automatic replies detection",
  "Opt-out detection"
];

const CampaignSequence = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />

      <article className="hero-section text-left has-illustration section-wrapper">
        <section className="content-wrapper">
          <section className="hero-section-text">
            <p className="tagline">Campaigns &amp; sequences</p>
            <h4 className="headline">Sell smarter, not harder, with better automation</h4>
            <h6 className="subheading">Increase sales, drive retention and make your reps 3x more productive</h6>
            <Link passHref href={signUpPath}>
              <a className="button is-dark is-large signup-cta">
                <span>Send a Campaign — It’s Free</span>
                {/* <i className="fa fa-chevron-right"></i> */}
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
            <Image src={illustrationCampaignsImage} alt="illustration of a woman breaking a call line" />
          </section>
        </section>
      </article>

      <TrustedCompanies />
      <Stats />

      <section className="steps-section section-wrapper section-relative section-white">
        <section className="content-wrapper">
          <div className="steps-tabs-content left">
            <div className="steps-tabs-content-inner-wrapper">
              {items.map((item, index) => {
                return (
                  <div key={index} className="steps-tabs ">
                    <h5 className="steps-heading">{item.heading}</h5>
                    <p className="steps-text-content">{item.info}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="steps-tabs-media">
            <Image alt="campaign flow" className="flowchart" src={campaignsFlowImage} />
          </div>
        </section>
      </section>

      <section className="magic-steps-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="tagline">
            SDR<span>s</span>, Ae<span>s</span> &amp; Account managers
          </h6>
          <h5 className="section-header">Book more meetings and convert them into opportunities with less work</h5>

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

      <section className="mockup-section section-wrapper">
        <section className="content-wrapper">
          <h5 className="section-header">Experience campaigns today</h5>
          <Link passHref href={signUpPath}>
            <a className="is-black button is-large is-outlined">Send a Campaign — It’s Free</a>
          </Link>
          <Image alt="campaign view" className="mockup-media" src={campaignsScreenImage} />
        </section>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={inboundExistingPhoneSystemImage} alt="man looking at existing phone systems logos" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Onboard &amp; ramp new Reps faster</h3>
              <ul className="comparison-info-list-wrapper">
                {onboard.map((item, index) => {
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
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={tradeshowImage} className="feature-showcase-img" alt="call recordings and transcripts" />
            </div>
            <div className="comparison-info">
              <h6 className="tagline">
                VP<span>s</span> of sales, Sales Managers &amp; Customer Success managers
              </h6>
              <h3 className="comparison-info-title">Meet and exceed your sales quota</h3>
              <ul className="comparison-info-list-wrapper">
                {quota.map((item, index) => {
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

CampaignSequence.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default CampaignSequence;
