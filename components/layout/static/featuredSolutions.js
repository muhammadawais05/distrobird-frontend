import Link from "next/link";
import { useState } from "react";

import Image from "../../image";
import getPath from "../../../config/url";
import campaignsImage from "../../../public/images/campaigns.jpg";
import sharedInboxSxrnImage from "../../../public/images/shared-inbox-sxrn.jpg";
import voicScreenVariationsImage from "../../../public/images/voice-screen-variations.jpg";

const signUpPath = getPath("signUpPath").href;
const sharedInboxPath = getPath("sharedInboxPath").href;
const outboundVoicePath = getPath("outboundVoicePath").href;
const campaignSequencePath = getPath("campaignSequencePath").href;

const panel1 = ({ active }) => (
  <section className={`featured-products-section section-wrapper${active ? " featured-products-section-active" : ""}`}>
    <section className="content-wrapper content-wrapper-extend">
      <section className="product-preview">
        <div className="product-preview-item">
          <Image alt="P2P Or large scale SMS" className="product-preview-img" src={campaignsImage} />
        </div>
      </section>
      <div className="product-preview-content">
        <h5 className="featured-products-heading">
          More revenue. <br />
          Less work.
        </h5>
        <p className="featured-products-text">
          Multi-touch email and SMS automation to help your team reliably book more meetings with prospects
        </p>
        <div>
          <p className="features-product-list">
            <svg
              width={12}
              height={13}
              viewBox="0 0 12 13"
              className="features-product-check"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                fill="#000"
              />
            </svg>
            <span className="d-block">
              <strong>Prospect: </strong>
              Automatically funnel inbound leads from your app into the right sequences based on company or lead
              characteristics.
            </span>
          </p>
          <p className="features-product-list">
            <svg
              width={12}
              height={13}
              viewBox="0 0 12 13"
              className="features-product-check"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                fill="#000"
              />
            </svg>
            <span className="d-block">
              <strong>Engage: </strong>
              Build complex multi-channel cadences that move prospects closer to a sale based on the content of their
              engagement.
            </span>
          </p>
          <p className="features-product-list">
            <svg
              width={12}
              height={13}
              viewBox="0 0 12 13"
              className="features-product-check"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                fill="#000"
              />
            </svg>
            <span className="d-block">
              <strong>Close: </strong>
              Land &amp; expand with ease using automated campaigns based on the app activity or inactivity of your
              existing customers.
            </span>
          </p>
          <br />
          <div className="feautured-products-btn-container">
            <Link passHref href={signUpPath}>
              <a href={signUpPath} className="button is-black is-large feautured-products-btn">
                Send a Campaign — It’s Free
              </a>
            </Link>
            <Link passHref href={campaignSequencePath}>
              <a href={campaignSequencePath} className="text-black">
                <strong>See all features</strong>
              </a>
            </Link>
          </div>
        </div>
      </div>
    </section>
  </section>
);

const panel2 = ({ active }) => (
  <section className={`featured-products-section section-wrapper${active ? " featured-products-section-active" : ""}`}>
    <section className="content-wrapper content-wrapper-extend">
      <section className="product-preview">
        <div className="product-preview-item">
          <Image alt="P2P Or large scale SMS" className="product-preview-img" src={voicScreenVariationsImage} />
        </div>
      </section>
      <div className="product-preview-content">
        <h5 className="featured-products-heading">Talk to customers anywhere in the world.</h5>
        <p className="featured-products-text">
          A cloud call-center software designed specifically for B2B sales, support and customer success teams
        </p>
        <div>
          <p className="features-product-list">
            <svg
              width={12}
              height={13}
              viewBox="0 0 12 13"
              className="features-product-check"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                fill="#000"
              />
            </svg>
            <span className="d-block">
              <strong>Inbound sales &amp; support: </strong>
              Connect customers and leads to the right reps with flexible rule-based routing.
            </span>
          </p>
          <p className="features-product-list">
            <svg
              width={12}
              height={13}
              viewBox="0 0 12 13"
              className="features-product-check"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                fill="#000"
              />
            </svg>
            <span className="d-block">
              <strong>Outbound dialer: </strong>
              Double your call volume without sacrificing quality with our power, predictive and preview dialers.
            </span>
          </p>
          <p className="features-product-list">
            <svg
              width={12}
              height={13}
              viewBox="0 0 12 13"
              className="features-product-check"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                fill="#000"
              />
            </svg>
            <span className="d-block">
              <strong>Call automation: </strong>
              Auto create and assign call tasks based on lead activity on your site, or engagement across email and SMS
              channels.
            </span>
          </p>
          <br />

          <div className="feautured-products-btn-container">
            <Link passHref href={signUpPath}>
              <a href={signUpPath} className="button is-black is-large feautured-products-btn">
                Start Calling — It’s Free
              </a>
            </Link>

            <Link passHref href={outboundVoicePath}>
              <a href={outboundVoicePath} className="text-black">
                <strong>See all features</strong>
              </a>
            </Link>
          </div>
        </div>
      </div>
    </section>
  </section>
);

const panel3 = ({ active }) => (
  <section className={`featured-products-section section-wrapper${active ? " featured-products-section-active" : ""}`}>
    <section className="content-wrapper content-wrapper-extend">
      <section className="product-preview">
        <div className="product-preview-item">
          <Image alt="P2P Or large scale SMS" className="product-preview-img" src={sharedInboxSxrnImage} />
        </div>
      </section>
      <div className="product-preview-content">
        <h5 className="featured-products-heading">
          A collaborative inbox
          <br />
          for teams.
        </h5>
        <p className="featured-products-text">
          Share knowledge across functional teams to help resolve customer issues or respond to prospect inquiries
          quickly — no ticket numbers required
        </p>
        <div>
          <p className="features-product-list-desc">Built for:</p>
          <p className="features-product-list">
            <svg
              width={12}
              height={13}
              viewBox="0 0 12 13"
              className="features-product-check"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                fill="#000"
              />
            </svg>
            <span className="d-block">
              <strong>Sales Teams</strong>{" "}
            </span>
          </p>
          <p className="features-product-list">
            <svg
              width={12}
              height={13}
              viewBox="0 0 12 13"
              className="features-product-check"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                fill="#000"
              />
            </svg>
            <span className="d-block">
              <strong>Support Teams</strong>{" "}
            </span>
          </p>
          <p className="features-product-list">
            <svg
              width={12}
              height={13}
              viewBox="0 0 12 13"
              className="features-product-check"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                fill="#000"
              />
            </svg>
            <span className="d-block">
              <strong>IT &amp; Operations</strong>
            </span>
          </p>
          <p className="features-product-list">
            <svg
              width={12}
              height={13}
              viewBox="0 0 12 13"
              className="features-product-check"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                fill="#000"
              />
            </svg>
            <span className="d-block">
              <strong>Customer Success Teams</strong>
            </span>
          </p>
          <br />
          <div className="feautured-products-btn-container">
            <Link passHref href={signUpPath}>
              <a href={signUpPath} className="button is-black is-large feautured-products-btn">
                Connect an Inbox — It’s Free
              </a>
            </Link>
            <Link passHref href={sharedInboxPath}>
              <a href={sharedInboxPath} className="text-black">
                <strong>See all features</strong>
              </a>
            </Link>
          </div>
        </div>
      </div>
    </section>
  </section>
);

const tabs = [
  {
    heading: "sales",
    panel: panel1,
    info: "Campaigns & sequences",
    body: "Capture leads from your website and funnel them into multi-channel campaigns or sequences that will help close the sale."
  },
  {
    heading: "support",
    info: "Voice & SMS",
    body: "Deploy a cloud contact center in 5-minutes. No hardware required. Start speaking with customers and prospects anywhere in the world immediately.",
    panel: panel2
  },
  {
    heading: "collaboration",
    info: "Shared inbox",
    body: "Manage group inboxes like sales@, onboarding@, or accounts@ in one place. A timeline-based shared inbox built for speed and collaboration.",
    panel: panel3
  }
];

const FeaturedSolutions = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const setTab = (index) => setTabIndex(index);

  return (
    <>
      <section className="featured-solutions-section section-wrapper">
        <section className="content-wrapper">
          {tabs.map((item, index) => (
            <a
              key={item.heading}
              onClick={() => setTab(index)}
              className={`solution-card
                  ${index === tabIndex ? "solution-card-active" : ""}`}
            >
              <section className="solution-card-body">
                <span className="solution-card-label text-grey">{item.heading}</span>
                <h6 className="solution-card-heading">{item.info}</h6>
                <p className="solution-card-info">{item.body} </p>
              </section>
            </a>
          ))}
        </section>
      </section>
      {tabs.map((item, index) => {
        const Panel = item.panel;

        return <Panel key={item.heading} active={index === tabIndex} />;
      })}
    </>
  );
};

export default FeaturedSolutions;
