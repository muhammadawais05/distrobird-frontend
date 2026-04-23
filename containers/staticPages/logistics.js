import Link from "next/link";
import { useMemo } from "react";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import campaignsImage from "../../public/images/campaigns.jpg";
import logisticsImage from "../../public/images/logistics.jpg";
import SignupCta from "../../components/layout/static/signupCta";
import keepRevenueImage from "../../public/images/keep-revenue.png";
import flexRoutingImage from "../../public/images/flex-routing.svg";
import Testimonial from "../../components/layout/static/testimonial";
import moreCustomerImage from "../../public/images/more-customer.svg";
import Integrations from "../../components/layout/static/integrations";
import ResourceSection from "../../components/layout/static/resourceSection";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";
import featuresLogisticsImage from "../../public/images/features-logistics.png";
import deliveryIllustrationImage from "../../public/images/delivery-illustration.jpg";
import voiceScreenVariationsImage from "../../public/images/voice-screen-variations.jpg";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;
const outboundVoicePath = getPath("outboundVoicePath").href;
const campaignSequencePath = getPath("campaignSequencePath").href;

const items = [
  {
    heading: "Carrier & customer engagement",
    info: "Stay connected with carriers on the go and customers waiting for deliveries via email, SMS or voice calls; this means your team is always reachable across every channel "
  },
  {
    heading: "Vendor & supplier communication",
    info: " Automated message assignments and response SLAs means you can avoid breaks in communication between your team and vendors or suppliers that can cause shipping delays and significant losses "
  },
  {
    heading: "Team Collaboration",
    info: "Use comments and internal discussions to collaborate on inbound requests without unnecessary CCs or BCCs "
  }
];

const features = [
  "Analytics & reporting",
  "Custom variables",
  "Automated tagging",
  "Rules & automation",
  "Task management",
  "Messenger",
  "Outbound dialer",
  "Smart A/B testing",
  "Team member activity tracking",
  "Inbound call center software",
  "Inbound lead capture & form tracking",
  "Shared inbox for shipping@, inquiries@ accounts@",
  "CRM & Inbox bi-directional sync",
  "Personalized multi-channel sequences (Email, SMS, voice)"
];

const Logistics = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  const boxes = useMemo(
    () => [
      {
        heading: "Acquire more customers",
        info: `${appName}'s's rule engine allows you to create automated sequences targeting prospects and customers at every stage of your pipeline. Whether it's website visitors, inactive customers, or leads in your nurturing campaigns; you can rest easy knowing these deals won't fall through the cracks`,
        image: {
          link: moreCustomerImage,
          alt: "better-engagement"
        }
      },
      {
        heading: "No more lost revenue",
        info: " Missed messages and calls result in lost revenue for your growing business. With our customer-centric inbox, your team gets a single view of each customers’ interaction with your business across channels and teams, including website activities organized in a chronological timeline. Use SLAs to enforce faster response times on your team so critical messages don’t go unanswered ",
        image: {
          alt: "share inbox",
          link: keepRevenueImage
        }
      },
      {
        heading: "Flexible routing rules",
        info: "Automatically route inbound quotes and shipment requests across any channel to the appropriate teammate and collaborate seamlessly with internal comments and discussions tied to each request ",
        image: {
          link: flexRoutingImage,
          alt: "data-collection"
        }
      }
    ],
    [appName]
  );

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section section-wrapper">
        <section className="content-wrapper content-wrapper">
          <section className="hero-section-text">
            <h4 className="headline">The communication platform built for modern logistics teams</h4>
            <h6 className="subheading">Shared inbox, voice and sales automation on a single platform</h6>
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
            <Image src={logisticsImage} className="r-img" alt="" />
          </section>
        </section>
      </article>

      <TrustedCompanies />

      <section className="steps-section section-wrapper no-background">
        <section className="content-wrapper">
          <div className="steps-tabs-media left">
            <Image src={deliveryIllustrationImage} alt="production" />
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

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop nobottom">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={featuresLogisticsImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Get more than a shared inbox</h3>
              <p className="comparison-info-text">
                consolidate your sales &amp; customer engagement tech stack in one place
              </p>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">Shared inbox</li>
                <li className="comparison-info-list-item">Multi-channel sequences &amp; campaigns</li>
                <li className="comparison-info-list-item">SMS web messenger</li>
                <li className="comparison-info-list-item">Form tracking</li>
                <li className="comparison-info-list-item">Outbound dialer &amp;</li>
                <li className="comparison-info-list-item">Inbound call center software</li>
              </ul>
              <p className="comparison-info-text">All in a single solution</p>
            </div>
          </div>
        </div>
      </section>

      <section className="magic-steps-section section-wrapper">
        <section className="content-wrapper">
          {boxes.map((item, index) => {
            return (
              <section key={index} className="magic-step-card no-transform">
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
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={voiceScreenVariationsImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">A unified platform that meets your customers where they are</h3>
              <p className="comparison-info-text">
                Time is precious for both you and your customers. Give them the option to shift from email to phone call
                or SMS; without buying 4 different tools or cobbling together multiple integrations
              </p>
              <div className="feautured-products-btn-container">
                <Link passHref href={outboundVoicePath}>
                  <a className="button is-large is-outlined feautured-products-btn">
                    <span>See all voice features</span>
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
              <Image src={campaignsImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Go beyond 1-to-1 customer engagement</h3>
              <p className="comparison-info-text">
                {`${appName}`}’s automated sequences means you can reach one or a million customers via email or SMS,
                and triage campaign responses to teammates without breaking a sweat. Reach your target audience at scale
              </p>
              <div className="feautured-products-btn-container">
                <Link passHref href={campaignSequencePath}>
                  <a className="button is-large is-outlined feautured-products-btn">
                    <span>Learn more about sequences</span>
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-group-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="features-group-heading">
            All the features you need to stay on top of your shipping and logistics operations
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

Logistics.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Logistics;
