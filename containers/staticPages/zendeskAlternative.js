import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import failImage from "../../public/images/fail.svg";
import successImage from "../../public/images/success.svg";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import campaignsImage from "../../public/images/campaigns.jpg";
import bestToolsImage from "../../public/images/best-tools.jpg";
import automationImage from "../../public/images/automation.png";
import SignupCta from "../../components/layout/static/signupCta";
import streamLinedImage from "../../public/images/stream-lined.jpg";
import Testimonial from "../../components/layout/static/testimonial";
import featuresMainImage from "../../public/images/features-main.jpg";
import learningCurveImage from "../../public/images/learning-curve.png";
import sharedInboxSxrnImage from "../../public/images/shared-inbox-sxrn.jpg";
import ResourceSection from "../../components/layout/static/resourceSection";
import AlternativeHero from "../../components/layout/static/alternativesHero";
import voiceScreenVariationsImage from "../../public/images/voice-screen-variations.jpg";

const signInPath = getPath("signInPath").href;

const differences = [
  { feature: "Shared inbox", availability: false },
  { feature: "Tickets", availability: true, distroUnavailablity: true },
  { feature: "Comments & mentions", availability: false },
  { feature: "Team collaboration", availability: false },
  { feature: "Undo send", availability: true },
  { feature: "Templates/Canned responses", availability: true },
  { feature: "Customer-centric timeline view", availability: false },
  {
    feature: "Automated issue assignment & load balancing",
    availability: false
  },
  { feature: "SLA", availability: true },
  { feature: "Multi-organizations", availability: false },
  { feature: "SMS messenger", availability: false },
  { feature: "Granular role-based access control", availability: false },
  { feature: "Snooze conversations", availability: true },
  { feature: "Collision detection", availability: true },
  { feature: "Form submissions tracking", availability: false },
  { feature: "Query-based contact segmentation", availability: false },
  { feature: "Automated CSAT surveys", availability: true },
  { feature: "Mail merge with custom variables", availability: false },
  { feature: "Multi-channel sequences", availability: false },
  { feature: "Workspaces", availability: false },
  { feature: "Cloud contact center", availability: false },
  { feature: "Outbound dialer", availability: false },
  { feature: "Free plan", availability: false }
];

const ZendeskAlternative = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <AlternativeHero
        name="Zendesk"
        body={`You've come to the right place! See why ${appName}’s customer-centric shared inbox with built in sequences and cloud voice is better for connecting with your customers to drive instant results`}
      />

      <section className="comparison-section section-wrapper comparison-section-white">
        <div className="content-wrapper">
          <h2 className="comparison-headline">
            Here's the difference between {`${appName}`} and Zendesk, and why you should pay attention
          </h2>
          <div className="comparison-body">
            <div className="comparison-info">
              <p className="comparison-info-text">
                Get more than a ticketing software. Consolidate your sales &amp; customer engagement tech stack in one
                place
              </p>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">Shared Inbox</li>
                <li className="comparison-info-list-item">Multi-channel sequences &amp; campaigns,</li>
                <li className="comparison-info-list-item">SMS web messenger</li>
                <li className="comparison-info-list-item">Outbound dialer, &amp; Inbound call center software.</li>
              </ul>
              <p className="comparison-info-text">All in a single solution. Zendesk can't do that</p>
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
              <Image src={streamLinedImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Streamlined workflow, Zero bloat</h3>
              <p className="comparison-info-text">
                Zendesk is difficult to navigate and spreads your data across multiple tools that don’t talk to each
                other well. This makes it difficult for your team to have a clear picture each customer’s journey
              </p>
              <p className="comparison-info-text">
                With {`${appName}`}, you get a single view of your customers’ interaction with your business across
                channels and teams, including website activities organized in a chronological timeline so your team can
                provide the world-class service customers deserve{" "}
              </p>
              <Link href={signInPath} passHref>
                <a className="button is-large">
                  <span>See all features</span>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-info">
              <h3 className="comparison-info-title">No learning curve</h3>
              <p className="comparison-info-text">
                {`${appName}`} extends the familiarity of email clients to every other channel your customers engage
                with SMS, voice, and social. Unlike Zendesk, this means you can onboard your team and deploy in minutes,
                not days
              </p>
            </div>
            <div className="comparison-image-container">
              <Image src={learningCurveImage} alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={sharedInboxSxrnImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Tickets are impersonal &amp; outdated</h3>
              <p className="comparison-info-text">
                Zendesk loves tickets, but your customers want to be treated like people, not numbers in a queue
              </p>
              <p className="comparison-info-text">
                {`${appName}`}’s inbox puts customers front and center. In addition to the chronological timeline we
                help you create, our platform automatically enriches contact data so your team knows exactly who they’re
                talking to, and how to keep them delighted
              </p>
              <Link href={signInPath} passHref>
                <a className="button is-large">
                  <span>See all features</span>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-info">
              <h3 className="comparison-info-title">Get more done with automation</h3>
              <p className="comparison-info-text">
                With {`${appName}`}’s rule engine, you can create automated sequences targeting prospects and customers
                at every stage of your pipeline. From website visitors, inactive leads, or customers with low CSAT
                numbers, you can rest easy knowing they won't fall through the cracks
              </p>
            </div>
            <div className="comparison-image-container">
              <Image src={automationImage} alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={voiceScreenVariationsImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">A unified platform that meets your customers where they are</h3>
              <p className="comparison-info-text">
                Time is precious for both you and your customers. Give them the option to shift from email to phone call
                or SMS without buying 4 different tools or cobbling together multiple integrations on Zendesk
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-features-section section-wrapper">
        <section className="content-wrapper">
          <h5 className="section-header-title">Here's why {`${appName}`} is the #1 alternative to Zendesk</h5>
          <article className="features-comparison-table">
            <section className="features-comparison-tr">
              <p className="features-comparison-th for-title" />
              <p className="features-comparison-th for-feature">Zendesk</p>
              <p className="features-comparison-th for-feature">{`${appName}`}</p>
            </section>
            {differences.map((item, index) => {
              return (
                <section key={index} className="features-comparison-tr">
                  <p className="features-comparison-td for-title">{item.feature}</p>
                  <p className="features-comparison-td for-feature">
                    <Image
                      src={item.availability ? successImage : failImage}
                      className="pricing-feature-icon"
                      alt="green check icon for available feature"
                    />
                  </p>
                  <p className="features-comparison-td for-feature">
                    <Image
                      src={item.distroUnavailablity ? failImage : successImage}
                      alt="green check icon for available feature"
                      className="pricing-feature-icon"
                    />
                  </p>
                </section>
              );
            })}
          </article>
        </section>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-info">
              <h3 className="comparison-info-title">Go beyond 1-to-1 customer engagement</h3>
              <p className="comparison-info-text">
                {`${appName}`}’s automated sequences means you can reach one or a million customers via email or SMS,
                and triage campaign responses to teammates without breaking a sweat. Reach your target audience at scale
              </p>
              <Link href={signInPath} passHref>
                <a className="button is-large">
                  <span>See all features</span>
                </a>
              </Link>
            </div>
            <div className="comparison-image-container">
              <Image src={campaignsImage} alt="" />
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

      <Testimonial />
      <ResourceSection posts={posts} />
      <SignupCta
        body={`Start with a free account. No demos or credit card required. Join hundreds of companies who seamlessly switched from Zendesk to ${appName}.`}
      />
      <Footer />
    </>
  );
};

ZendeskAlternative.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default ZendeskAlternative;
