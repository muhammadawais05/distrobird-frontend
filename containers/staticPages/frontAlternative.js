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
import Testimonial from "../../components/layout/static/testimonial";
import featuresMainImage from "../../public/images/features-main.jpg";
import Integrations from "../../components/layout/static/integrations";
import inboxCropScreenImage from "../../public/images/inbox-crop-screen.jpg";
import ResourceSection from "../../components/layout/static/resourceSection";
import AlternativeHero from "../../components/layout/static/alternativesHero";
import voiceScreenVariationsImage from "../../public/images/voice-screen-variations.jpg";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;
const sharedInboxPath = getPath("sharedInboxPath").href;
const campaignSequencePath = getPath("campaignSequencePath").href;

const differences = [
  { feature: "Shared inbox", availability: true },
  { feature: "Comments & mentions", availability: true },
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
  { feature: "Automated CSAT surveys", availability: false },
  { feature: "Mail merge with custom variables", availability: false },
  { feature: "Multi-channel sequences", availability: false },
  { feature: "Workspaces", availability: false },
  { feature: "Cloud contact center", availability: false },
  { feature: "Outbound dialer", availability: false },
  { feature: "Free plan", availability: false }
];

const FrontAlternative = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <AlternativeHero
        name="Front"
        body={`You've come to the right place! See why ${appName}'s customer-centric shared inbox with built in sequences and cloud voice is better for connecting with your customers to drive instant results`}
      />

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper">
          <h2 className="comparison-headline">
            Here's the difference between {`${appName}`} and Front, and why you should pay attention
          </h2>
          <div className="comparison-body">
            <div className="comparison-info">
              <p className="comparison-info-text">
                Get more than a shared inbox. Consolidate your sales &amp; customer engagement tech stack in one place
              </p>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">Shared Inbox</li>
                <li className="comparison-info-list-item">Multi-channel sequences &amp; campaigns</li>
                <li className="comparison-info-list-item">SMS web messenger</li>
                <li className="comparison-info-list-item">Outbound dialer, &amp; Inbound call center software</li>
              </ul>
              <p className="comparison-info-text">All in a single solution. Front can't do that.</p>
            </div>
            <div className="comparison-image-container">
              <Image src={voiceScreenVariationsImage} alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={automationImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Get more done with automation</h3>
              <p className="comparison-info-text">
                {`${appName}`}'s rule engine allows you to create automated sequences targeting prospects and customers
                at every stage of your pipeline. Whether it's website visitors, inactive customers, or leads in your
                nurturing campaigns, you can rest easy knowing these deals won't fall through the cracks
              </p>
              <Link passHref href={signUpPath}>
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
            <Image src={inboxCropScreenImage} alt="inbox-screen" />
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper">
          <div className="comparison-body">
            <div className="comparison-info">
              <h3 className="comparison-info-title">A unified platform that meets your customers where they are</h3>
              <p className="comparison-info-text">
                Time is precious for both you and your customers. Give them the option to shift from email to phone call
                or SMS; without buying 4 different tools or cobbling together multiple integrations on Front
              </p>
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
              <Image src={campaignsImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Go beyond 1-to-1 customer engagement</h3>
              <p className="comparison-info-text">
                {`${appName}`}’s automated sequences means you can reach one or a million customers via email or SMS,
                and triage campaign responses to teammates without breaking a sweat. Reach your target audience at scale
              </p>
              <Link href={campaignSequencePath} passHref>
                <a className="button is-large">
                  <span>Learn more about sequences</span>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-features-section section-wrapper">
        <section className="content-wrapper">
          <h5 className="section-header-title">Here's why {`${appName}`} is the #1 alternative to Front</h5>
          <article className="features-comparison-table">
            <section className="features-comparison-tr">
              <p className="features-comparison-th for-title" />
              <p className="features-comparison-th for-feature">Front</p>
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

      <Integrations />
      <Testimonial />
      <ResourceSection posts={posts} />
      <SignupCta
        header="Ready to switch?"
        body={`Start with a free account. No demos or credit card required. Join hundreds of companies who seamlessly switched from Front to ${appName}.`}
      />
      <Footer />
    </>
  );
};

FrontAlternative.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default FrontAlternative;
