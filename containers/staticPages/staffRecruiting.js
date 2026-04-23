import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import targetImage from "../../public/images/target.jpg";
import Header from "../../components/layout/static/header";
import useAppName from "../../components/hooks/useAppName";
import Footer from "../../components/layout/static/footer";
import fastCogImage from "../../public/images/fast-cog.svg";
import interviewImage from "../../public/images/interview.jpg";
import campaignsImage from "../../public/images/campaigns.jpg";
import faceBlackImage from "../../public/images/face-black.svg";
import recruitUiImage from "../../public/images/recruit-ui.jpg";
import SignupCta from "../../components/layout/static/signupCta";
import Testimonial from "../../components/layout/static/testimonial";
import rateIncreaseImage from "../../public/images/rate-increase.jpg";
import graphIncreaseImage from "../../public/images/graph-increase.svg";
import recruitingFlowImage from "../../public/images/recruiting-flow.svg";
import ResourceSection from "../../components/layout/static/resourceSection";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;
const campaignSequencePath = getPath("campaignSequencePath").href;

const items = [
  {
    heading: "Find new hires",
    info: "Create outbound multi-channel sequences targeting candidates for open positions, or funnel job applicants from website submissions into automated sequences that’ll push them further down your funnel"
  },
  {
    heading: "Re-engage dormant candidates",
    info: "Create rules to re-engage dormant candidates in your CRM at contract end dates, or when relevant opportunities become available"
  },
  {
    heading: "Collaborate on everything",
    info: "From emails, to SMS or calls, collaborate with teammates on inbound messages from prospective and staffed candidates, automatically route these requests to the appropriate person on your team without missing a beat"
  }
];

const boxes = [
  {
    heading: "Faster scheduling",
    info: "With a 98% read rate and an average response rate of 40%, our built-in SMS campaign allows your team to schedule hundreds of candidate interviews at a fraction of the time, and reduce no-shows by 25% with automated reminders",
    image: {
      link: fastCogImage,
      alt: ""
    }
  },
  {
    heading: "Increase placements by 30%",
    info: "Re-engage candidates in your pipeline with useful career related content on a cadence; including matching jobs based on saved attributes. This allows your team to nurture these relationships and increase placements predictably",
    image: {
      link: graphIncreaseImage,
      alt: ""
    }
  },
  {
    heading: "Help new placements succeed",
    info: "Create workflows that automate on-boarding messages via email or SMS to new hires on their first day of deployment so they can get started on the right foot",
    image: {
      link: faceBlackImage,
      alt: ""
    }
  }
];

const features = [
  "Smart A/B testing",
  "Inbound call center software",
  "Outbound dialer",
  "Messenger",
  "Task management",
  "Rules & automation",
  "CRM & Inbox bi-directional sync",
  "Team member activity tracking",
  "Automated tagging",
  "Custom variables",
  "Analytics & reporting",
  "Personalized multi-channel sequences (Email, SMS, voice)",
  "Inbound lead capture & application form tracking",
  "Shared inbox for recruiting@, inquiries@ jobs@"
];

const StaffRecruiting = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section  section-wrapper">
        <section className="content-wrapper content-wrapper">
          <section className="hero-section-text">
            <h4 className="headline">Candidate engagement platform for modern HR teams</h4>
            <h6 className="subheading">Shared inbox, voice and sales automation for recruiting teams</h6>
            <Link passHref href={signUpPath}>
              <a className="button is-large signup-cta is-dark rounded-0">
                <span>Get Started &mdash; It’s Free</span>
                <i className="fa fa-chevron-right" />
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
            <Image src={interviewImage} className="r-img" alt="" />
          </section>
        </section>
      </article>

      <TrustedCompanies />

      <section className="steps-section section-wrapper no-background">
        <section className="content-wrapper">
          <div className="steps-tabs-media left">
            <Image src={recruitingFlowImage} alt="production" />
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
              <Image src={recruitUiImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Personalized communication at scale</h3>
              <p className="comparison-info-text">
                From new applicant engagement, interview scheduling, or placement notifications, automate your outreach
                via email, SMS or voice, so your recruiters can spend their time building stronger relationships
              </p>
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
                  <Image src={item.image.link} alt={item.image.alt} className="magic-step-icon" />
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
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={rateIncreaseImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Improve your redeployment rate by 25%</h3>
              <p className="comparison-info-text">
                Use automated text messages and emails to re-engage contractors towards the end of their existing
                contracts; create reassignment tasks for the recruiters on your team to help them keep these contractors
                top of mind and match them with new assignments as quickly as possible
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={targetImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">No missed opportunities</h3>
              <p className="comparison-info-text">
                Missed messages and calls from prospective candidates result in lost revenue for your firm or clients.
                With our customer-centric inbox, your team gets a single view of each candidate’s interaction with your
                business across channels and teams, including website activities organized in a chronological timeline.
                Use SLAs to enforce faster response times on your team so critical messages don’t go unanswered
              </p>
              <div className="feautured-products-btn-container">
                <Link passHref href={signUpPath}>
                  <a className="button is-large is-black feautured-products-btn">
                    <span>Get started — it's free</span>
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
              <h3 className="comparison-info-title">Go beyond 1-to-1 candidate engagement</h3>
              <p className="comparison-info-text">
                {`${appName}`}’s automated sequences means you can reach one or a million candidates via email or SMS,
                and triage campaign responses to the right recruiters on your team without breaking a sweat. Reach your
                target audience at scale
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
            All the features you need to stay on top of candidate engagement & recruitment activities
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
      <Testimonial />
      <ResourceSection posts={posts} />
      <SignupCta buttonText="Get Started &mdash; It's free" />
      <Footer />
    </>
  );
};

StaffRecruiting.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default StaffRecruiting;
