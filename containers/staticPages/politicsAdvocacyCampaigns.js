import Link from "next/link";
import { useMemo } from "react";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import SignupCta from "../../components/layout/static/signupCta";
import Testimonial from "../../components/layout/static/testimonial";
import enteringDataImage from "../../public/images/entering-data.jpg";
import ResourceSection from "../../components/layout/static/resourceSection";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";
import votersIllustrationImage from "../../public/images/voters-illustration.jpg";
import sharedInboxPoliticsImage from "../../public/images/shared-inbox-politics.jpg";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;

const items = [
  {
    heading: "Voter outreach",
    info: "Run your GOTV and Voter ID campaigns with ease. Drive up voter turn-out on election day with targeted messaging and calls in single tool "
  },
  {
    heading: " Fundraising & Donor stewardship  ",
    info: " Automate your fundraising outreaches using sequences to increase repeat donations without manual follow-ups"
  },
  {
    heading: "Events & Rallies",
    info: "Send invites and automate follow-ups for virtual and in-person events. See what channels lead to the highest conversion, and optimize your messaging with A/B testing "
  },
  {
    heading: "Volunteer & member engagement",
    info: "Rally the troop with ease. Our shared inbox simplifies collaboration among volunteers, and significantly reduces ramp-up time for new recruits  "
  }
];

const features = [
  "Smart A/B testing",
  "Outbound dialer",
  "Messenger",
  "Rules & automation",
  "Task management",
  "Opt-out detection",
  "Custom variables",
  "Automated tagging",
  "Rep. activity tracking",
  "Analytics & reporting",
  "Positive response detection",
  "Template performance tracking",
  "Inbound lead capture & form tracking",
  "Personalized multi-channel sequences (Email, SMS, voice)",
  "CRM & Inbox bi-directional sync",
  "Calendar & appointments (coming soon)",
  "Do-not-contact domains management",
  "Shared sales inbox for sales@, inquiries@ accounts",
  "OOO & automatic replies detection"
];

const PoliticsAdvocacyCampaigns = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  const feats = useMemo(
    () => [
      {
        title: "SMS",
        body: "Build trust with your audience without sacrificing speed. Run TCPA-compliant manual SMS campaigns, or reach millions of subscribed supporters in minutes using our fully automated SMS campaigns"
      },
      {
        title: "Inbound Call Center",
        body: "Triage inbound calls from donors and supporters to the right reps with flexible rule-based routing. Our built-in AI agent will engage callers via SMS to help them complete simple tasks like RSVP’ing to campaign events or making a donation; freeing up your reps to handle more complex conversations"
      },
      {
        title: "Outbound Voice",
        body: "Each volunteer on your team can power through 300+ calls per day without sacrificing quality using our built-in power dialers, or the TCPA-compliant turbo-click dialer. This is the most intuitive and user-friendly phone banking software that you’ll ever use "
      },
      {
        title: "Email Automation",
        body: "Yes, emails still work, and we’ve built the best solution to help you send millions of non-HTML emails with significantly higher read and response"
      },
      {
        title: "Multi-channel Sequences",
        body: "Combine SMS, email and voice channels with our built-in multi-channel campaigns. Use rules to determine when a contact enters or exits a campaign step. This will help you scale your personalized voter outreach, while saving your team hundreds of hours on follow-ups per week"
      },
      {
        title: "Collaboration",
        body: "Our shared inbox creates a chronological timeline of each voter or donor’s interactions with your team regardless of channel. Work together as a team on inbound inquiries using in-line commenting and notes, and automatically assign messages to the right reps based on context, expertise or seniority"
      },
      {
        title: "Data, Forms & Opt-ins",
        body: `Sync with NGP VAN, create direct CSV imports, or connect your existing web-forms to ${appName} to seamlessly map email subscribers, volunteer sign-ups and SMS opt-ins to specific groups and campaigns`
      },
      {
        title: "Mobile-ready",
        body: `Give volunteers the option to shift from the ${appName} web dashboard to a native iOS or Android apps, helping them maximize output even on the go`
      },
      {
        title: "Reporting & Analytics",
        body: "See how your team is performing in real-time, and use SLAs to track when messages or calls are going unanswered for too long. Our built in leaderboards help volunteers see how they stack-up against teammates to drive more productivity"
      },
      {
        title: "Unrivaled customer support",
        body: "From data migration, custom exports to implementation, our customer success team is available to provide any extra support needed during critical election dates"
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
            <h4 className="headline">Consolidate your voter &amp; volunteer engagement tech stack in one place</h4>
            <h6 className="subheading">
              Email Automation, TCPA-compliant SMS, Voice, &amp; Multi-channel sequences in a single solution
            </h6>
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
            <Image alt="" className="r-img" src={enteringDataImage} />
          </section>
        </section>
      </article>
      <TrustedCompanies />

      <section className="steps-section section-wrapper no-background">
        <section className="content-wrapper">
          <div className="steps-tabs-media left">
            <Image src={votersIllustrationImage} alt="production" />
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

      <section className="mockup-section section-wrapper">
        <section className="content-wrapper">
          <h5 className="section-header">Take {`${appName}`} for a spin</h5>
          <Link passHref href={signUpPath}>
            <a className="button button is-dark is-large">Get started — It’s Free</a>
          </Link>
          <Image alt="campaign view" className="mockup-media" src={sharedInboxPoliticsImage} />
        </section>
      </section>

      <section className="content-features-section section-wrapper">
        <div className="content-wrapper">
          <h3 className="content-features-title">All the features you need to scale your voter outreach</h3>
          <div className="content-features-list">
            {feats.map((item, index) => {
              return (
                <div key={index} className="content-features-list-item">
                  <h6 className="title">{item.title}</h6>
                  <p className="content-text">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="features-group-section section-wrapper pinkish-bg">
        <section className="content-wrapper">
          <h6 className="features-group-heading">Help each volunteer produce at the output of 10 reps</h6>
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

PoliticsAdvocacyCampaigns.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default PoliticsAdvocacyCampaigns;
