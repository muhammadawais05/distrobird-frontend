import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import failImage from "../../public/images/fail.svg";
import successImage from "../../public/images/success.svg";
import Header from "../../components/layout/static/header";
import useAppName from "../../components/hooks/useAppName";
import Footer from "../../components/layout/static/footer";
import profilesImage from "../../public/images/profiles.png";
import bestToolsImage from "../../public/images/best-tools.jpg";
import SignupCta from "../../components/layout/static/signupCta";
import Testimonial from "../../components/layout/static/testimonial";
import featuresMainImage from "../../public/images/features-main.jpg";
import voiceCustomerImage from "../../public/images/voice-customer.jpg";
// import SocialProof from "../../components/layout/static/socialProof";
import ResourceSection from "../../components/layout/static/resourceSection";
import inboxCropScreenImage from "../../public/images/inbox-crop-screen.jpg";
import AlternativeHero from "../../components/layout/static/alternativesHero";
import distrobirdFlowchartImage from "../../public/images/distrobird-flowchart.jpg";
import AlternativesFeatures from "../../components/layout/static/alternativesFeatures";
import voiceScreenVariationsImage from "../../public/images/voice-screen-variations.jpg";

const signInPath = getPath("signInPath").href;
const sharedInboxPath = getPath("sharedInboxPath").href;

const differences = [
  { feature: "Cloud contact center", availability: true },
  { feature: "Outbound dialer", availability: true },
  { feature: "Shared inbox", availability: false },
  { feature: "Comments & mentions", availability: false },
  { feature: "Undo send", availability: false },
  { feature: "Templates/Canned responses", availability: false },
  { feature: "Customer-centric timeline view", availability: false },
  {
    feature: "Automated issue assignment & load balancing",
    availability: false
  },
  { feature: "SLA", availability: true },
  { feature: "Multi-organizations", availability: false },
  { feature: "SMS messenger", availability: false },
  { feature: "Granular role-based access control", availability: false },
  { feature: "Snooze conversations", availability: false },
  { feature: "Collision detection", availability: false },
  { feature: "Form submissions tracking", availability: false },
  { feature: "Query-based contact segmentation", availability: false },
  { feature: "Automated CSAT surveys", availability: false },
  { feature: "Mail merge with custom variables", availability: false },
  { feature: "Multi-channel sequences", availability: false },
  { feature: "Workspaces", availability: false },
  { feature: "Free plan", availability: false }
];

const TalkdeskAlternative = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <AlternativeHero
        name="Talkdesk"
        body={`You've come to the right place! See why ${appName}’s cloud contact center with built in sequences and collaborative shared inbox is better for connecting with your customers to drive instant results`}
      />

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper">
          <h2 className="comparison-headline">
            Here's the difference between {`${appName}`} and Talkdesk, and why you should pay attention
          </h2>
          <div className="comparison-body">
            <div className="comparison-info">
              <p className="comparison-info-text">
                Get more than a business phone. Consolidate your sales &amp; customer engagement tech stack in one place
              </p>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">Remote-ready call center software</li>
                <li className="comparison-info-list-item">Outbound dialer</li>
                <li className="comparison-info-list-item">Shared inbox for email and SMS collaboration</li>
                <li className="comparison-info-list-item">Multi-channel sequences &amp; campaigns</li>
                <li className="comparison-info-list-item">SMS web messenger &amp; Workflow automation</li>
              </ul>
              <p className="comparison-info-text">All in a single solution. Talkdesk can't do that.</p>
            </div>
            <div className="comparison-image-container">
              <Image src={featuresMainImage} alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={distrobirdFlowchartImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Designed from the ground up for sales</h3>
              <p className="comparison-info-text">
                {`${appName}`}'s rule engine allows you to create automated call campaigns targeting prospects and
                customers at every stage of your pipeline
              </p>
              <p className="comparison-info-text">
                Configure rules based on the value of form fields like company size, revenues, or industry to help your
                team automate lead qualification. Assign high-value leads to reps who can call them immediately, and
                send low value leads to multi-channel sequences. It’s pure magic
              </p>
              <Link href={signInPath} passHref>
                <a className="button is-large">
                  <span>Try it now — it’s free</span>
                </a>
              </Link>
              &nbsp; &nbsp;
              <Link href={signInPath} passHref>
                <a className="button is-large is-outlined">
                  <span>See it in action</span>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-colored section-wrapper">
        <div className="content-wrapper">
          <h2 className="comparison-headline">Customer-centric Inbox</h2>
          <p className="comparison-section-sub">
            {`${appName}`} gives you a single view of your customers’ interaction with your business across voice, email
            and SMS, including website activities organized in a chronological timeline so your team can delight at
            every touch point
          </p>
          <div className="btn-wrapper">
            <Link href={sharedInboxPath} passHref>
              <a className="button is-large">
                <span>See all features</span>
              </a>
            </Link>
          </div>
          <div className="comparison-markup-contianer">
            <Image alt="inbox-screen" src={inboxCropScreenImage} />
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={voiceScreenVariationsImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Meet your customers where they are</h3>
              <p className="comparison-info-text">
                Time is precious for both you and your customers, so free up the phone lines by giving them the option
                to seamlessly shift from phone calls to email or SMS; without sacrificing quality or cobbling together
                multiple integrations on Talkdesk
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-info">
              <h3 className="comparison-info-title">AI voice agent</h3>
              <p className="comparison-info-text">
                High inbound call volume can overwhelm your team. {`${appName}`}
                ’s AI agent will engage inbound callers via text message and help them complete simple tasks like
                appointment booking, online ordering etc. without the help of your teammates. Talkdesk can’t do that
              </p>
            </div>
            <div className="comparison-image-container">
              <Image src={voiceCustomerImage} alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body ">
            <div className="comparison-image-container">
              <Image src={profilesImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Rich caller profiles</h3>
              <p className="comparison-info-text">
                Automatically enrich every inbound call to help your team know exactly who the contact is, what company
                they’re associated with, and how valuable they are to your team. Save countless hours on caller
                verification so your team can stay focused on delighting customers
              </p>
            </div>
          </div>
        </div>
      </section>

      <AlternativesFeatures />

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-info">
              <h3 className="comparison-info-title">Don’t overspend to engage prospects and customers</h3>
              <p className="comparison-info-text">
                We strongly believe that the best tools should be available to your business regardless of size. Start
                using {`${appName}`} 100% free, and only upgrade to a paid plan to match your growth
              </p>
            </div>
            <div className="comparison-image-container">
              <Image src={bestToolsImage} alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-features-section section-wrapper">
        <section className="content-wrapper">
          <h5 className="section-header-title">Here's why {`${appName}`} is the #1 alternative to Talkdesk</h5>
          <article className="features-comparison-table">
            <section className="features-comparison-tr">
              <p className="features-comparison-th for-title" />
              <p className="features-comparison-th for-feature">Talkdesk</p>
              <p className="features-comparison-th for-feature">{`${appName}`}</p>
            </section>
            {differences.map((item, index) => {
              return (
                <section key={index} className="features-comparison-tr">
                  <p className="features-comparison-td for-title">{item.feature}</p>
                  <p className="features-comparison-td for-feature">
                    <Image
                      className="pricing-feature-icon"
                      alt="green check icon for available feature"
                      src={item.availability ? successImage : failImage}
                    />
                  </p>
                  <p className="features-comparison-td for-feature">
                    <Image
                      src={successImage}
                      className="pricing-feature-icon"
                      alt="green check icon for available feature"
                    />
                  </p>
                </section>
              );
            })}
          </article>
        </section>
      </section>

      <Testimonial />
      {/* <SocialProof /> */}
      <ResourceSection posts={posts} />
      <SignupCta
        header="Ready to switch?"
        body={`Start with a free account. No demos or credit card required. Join hundreds of companies who seamlessly switched from Talkdesk to ${appName}.`}
      />
      <Footer />
    </>
  );
};

TalkdeskAlternative.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default TalkdeskAlternative;
