import Link from "next/link";
import { useMemo } from "react";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import globeImage from "../../public/images/globe.svg";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import revenueImage from "../../public/images/revenue.jpg";
import bestToolsImage from "../../public/images/best-tools.jpg";
import faceBlackImage from "../../public/images/face-black.svg";
import SignupCta from "../../components/layout/static/signupCta";
import shakeBlackImage from "../../public/images/shake-black.svg";
import Testimonial from "../../components/layout/static/testimonial";
import workingWomanImage from "../../public/images/working-woman.jpg";
import engageProspectImage from "../../public/images/engage-prospect.jpg";
import ResourceSection from "../../components/layout/static/resourceSection";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;
const pricingPath = getPath("pricingPath").href;
const sharedInboxPath = getPath("sharedInboxPath").href;
const outboundVoicePath = getPath("outboundVoicePath").href;
const campaignSequencePath = getPath("campaignSequencePath").href;

const problem = [
  "Your team has poor visibility into each customers journey, from lead stage to product evangelists. This makes it impossible to replicate your winning workflows across sales, support and customer success",
  "Your sales, support and customer success reps are constantly context switching between multiple tools, which results in productivity loss",
  "Each additional tool in your stack adds complexity to your workflow, duplicates data and increases your software spend per rep."
];

const solution = [
  "Multi-channel sequences & campaigns",
  "Shared inbox",
  "Outbound dialer",
  "Inbound call center software",
  "Form tracking &",
  "SMS web messenger"
];

const features = [
  "Personalized multi-channel sequences (Email, SMS, voice)",
  "Smart A/B testing",
  "Inbound voice",
  "Outbound dialer",
  "Messenger",
  "Task management",
  "Template performance tracking",
  "Calendar & appointments (coming soon)",
  "Rules & automation",
  "Site visitor tracking",
  "Form submission tracking",
  "CRM & Inbox bi-directional sync",
  "Automated tagging",
  "Custom variables",
  "Positive response detection",
  "OOO & automatic replies detection",
  "Do-not-contact domains management",
  "Analytics & reporting",
  "Shared sales & support inboxes for sales@, support@ accounts@, etc"
];

const B2BSaas = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  const boxes = useMemo(
    () => [
      {
        heading: "Solve customer problems",
        info: " Triage inbound customer requests to the right team, & collaborate seamless in our shared inbox so you can resolve their problems",
        image: {
          link: globeImage,
          alt: "better-engagement"
        },
        link: {
          path: sharedInboxPath,
          text: "Learn more about shared inbox"
        }
      },
      {
        heading: "Nurture happy customers",
        info: "Increase your net revenue retention by automatically re-engaging happy customers at the critical points that can drive referrals or upgrades  ",
        image: {
          link: faceBlackImage,
          alt: "share inbox"
        },
        link: {
          path: campaignSequencePath,
          text: " Learn more about sequences"
        }
      },
      {
        heading: "Lifecycle Engagement",
        info: `From on-boarding emails, free-to-paid conversion, product upsells, or renewals; ${appName} provides all the channels you need to stay on top of your customers' progress and be less reactive`,
        image: {
          link: shakeBlackImage,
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
            <h4 className="headline">All-in-one customer engagement platform for fast-growing B2B teams</h4>
            <h6 className="subheading">Sales, support and customer success in one place</h6>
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
            <Image width={65} alt="" className="floating-img" src={workingWomanImage} />
          </section>
        </section>
      </article>

      <TrustedCompanies />

      <section className="casestudy-section section-wrapper">
        <div className="content-wrapper">
          <div className="casestudy-body">
            <div className="casestudy-info">
              <h3 className="casestudy-info-title">Here’s the problem</h3>
              <p className="casestudy-info-text">
                Stitching together 5 different tools to talk to prospects and customers is killing your SaaS business,
                and here’s why:
              </p>
              <ul>
                {problem.map((item, index) => (
                  <li key={index} className="casestudy-info-list">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <span className="vertical-divider" />
            <div className="casestudy-info">
              <h3 className="casestudy-info-title">The Solution</h3>
              <p className="casestudy-info-text">Consolidate your customer engagement tech stack in one place:</p>
              <ul>
                {solution.map((item) => (
                  <li key={item} className="casestudy-info-list single">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="casestudy-info-text">
                All in a single solution. Give your revenue team a fully integrated customer engagement platform that
                captures a customer’s path from sales, support through retention without relying on heavy integrations
                across multiple products
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper nobottom">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={engageProspectImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Engage prospects</h3>
              <p className="comparison-info-text">
                Scale your outbound sales motion with rule based multi-channel sequences and a power dialer, so you can
                close more deals predictably
              </p>
              <div className="feautured-products-btn-container">
                <Link passHref href={outboundVoicePath}>
                  <a className="button is-large is-outlined feautured-products-btn">
                    <span>Learn more about voice</span>
                  </a>
                </Link>
              </div>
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
                  <Image src={item.image.link} className="magic-step-icon" alt={item.image.alt} />
                </div>
                <h6 className="magic-step-heading">{item.heading}</h6>
                <p className="magic-step-info">{item.info}</p>
                {item.link && (
                  <Link passHref href={item.link.path}>
                    <a>
                      <span>{item.link.text}</span>
                      <i className="fa fa-angle-right" />
                    </a>
                  </Link>
                )}
              </section>
            );
          })}
        </section>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={revenueImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Generate predictable revenue</h3>
              <p className="comparison-info-text">
                Features are great, and we have lots of it. What really matters to you though is making sure that reps
                are closing deals and solving customer problems faster. This is why we designed {`${appName}`} to save
                each rep 1-2 hours per day through automation; they can spend 10 additional hours per week engaging
                prospects and customers meaningfully
              </p>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">
                  Retain 50% more trial signups with proactive lead engagement via email, SMS or calls
                </li>
                <li className="comparison-info-list-item">Increase your outbound response rates by 35%</li>
                <li className="comparison-info-list-item">Achieve 15% lift in your email-to-demo conversion</li>
                <li className="comparison-info-list-item">Save 10 hours per week by doing less manual work</li>
              </ul>
              <Link passHref href={`${pricingPath}#roi-calculator`}>
                <a className="button is-large is-outlined">
                  <span>Calculate your ROI</span>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={bestToolsImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Don’t overspend to engage prospects and customers</h3>
              <p className="comparison-info-text">
                We strongly believe that the best tools should be available to your business regardless of size. Start
                using {`${appName}`} 100% free, and only upgrade to a paid plan to match your growth
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="features-group-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="features-group-heading">All the features you need to help your team grow predictably</h6>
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

      <Testimonial />
      {/* <SocialProof /> */}
      <ResourceSection posts={posts} />
      <SignupCta buttonText="Get Started &mdash; It's free" />
      <Footer />
    </>
  );
};

B2BSaas.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default B2BSaas;
