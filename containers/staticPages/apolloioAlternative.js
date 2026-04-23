import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import failImage from "../../public/images/fail.svg";
import teamImage from "../../public/images/team-img.png";
import successImage from "../../public/images/success.svg";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import revenueImage from "../../public/images/revenue.jpg";
import bestToolsImage from "../../public/images/best-tools.jpg";
import automationImage from "../../public/images/automation.png";
import SignupCta from "../../components/layout/static/signupCta";
import Testimonial from "../../components/layout/static/testimonial";
import featuresMainImage from "../../public/images/features-main.jpg";
// import SocialProof from "../../components/layout/static/socialProof";
import Integrations from "../../components/layout/static/integrations";
import ResourceSection from "../../components/layout/static/resourceSection";
import AlternativeHero from "../../components/layout/static/alternativesHero";

const signUpPath = getPath("signUpPath").href;
const pricingPath = getPath("pricingPath").href;
const sharedInboxPath = getPath("sharedInboxPath").href;

const differences = [
  { feature: "Sequences", availability: true },
  { feature: "Rules-based sequence triggers & exits", availability: false },
  { feature: "Email, phone, task steps", availability: true },
  { feature: "Response detection", availability: true },
  { feature: "Rolling campaigns", availability: true },
  { feature: "Sending windows", availability: true },
  { feature: "Sending limits", availability: true },
  { feature: "A/B testing", availability: true },
  { feature: "Do-not-contact lists/domains", availability: true },
  { feature: "Exclusions", availability: true },
  { feature: "Contact ownership", availability: true },
  { feature: "Admin managed sequences", availability: false },
  { feature: "Automated workflows", availability: false },
  { feature: "SMS step", availability: false },
  { feature: "Automated call step", availability: false },
  { feature: "Built-in power dialer", availability: false },
  { feature: "Shared inbox for collaboration", availability: false },
  { feature: "Comments & mentions", availability: false },
  { feature: "Customer-centric timeline view", availability: false },
  {
    feature: "Automated reply assignment & load balancing",
    availability: false
  },
  { feature: "SLA", availability: false },
  { feature: "Multi-organizations & workspaces", availability: false },
  { feature: "SMS messenger", availability: false },
  { feature: "Granular role-based access control", availability: false },
  { feature: "Form submissions tracking", availability: false },
  { feature: "Query-based contact segmentation", availability: false },
  { feature: "Stripe-based sequences", availability: false },
  { feature: "Multi-channel sequences", availability: false },
  { feature: "Cloud call-center ", availability: false }
];

const ApolloIoAlternative = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <AlternativeHero
        name="Apollo.io"
        body={`You've come to the right place! See why ${appName}'s multi-channel sequences with built in shared inbox and cloud voice is better for connecting with your leads to drive instant results`}
      />
      {/* Hero Section Ends */}

      <section className="casestudy-section section-wrapper">
        <div className="content-wrapper">
          <div className="casestudy-body">
            <div className="casestudy-info">
              <h3 className="casestudy-info-title">The Problem</h3>
              <p className="casestudy-info-text">
                Typical email “automation” software like Apollo.io dumps every other essential task on your sales team
                once a contact replies
              </p>
              <p className="casestudy-info-text">
                This means your reps are still spending 10-15 hours each week wading through non-actionable messages
                from low-value prospects, and manually logging tasks while the software takes a break. Enter{" "}
                {`${appName}`}
              </p>
            </div>
            <span className="vertical-divider" />
            <div className="casestudy-info">
              <h3 className="casestudy-info-title">The Solution</h3>
              <p className="casestudy-info-text">
                {`${appName}`} starts by funneling inbound leads from your website into relevant multi-channel sequences
                based on prospect characteristics
              </p>
              <p className="casestudy-info-text">
                Our AI-driven platform takes automation beyond the initial sequence reply, by sending prospects down new
                sequence paths based on their response to the initial outreach, automated follow-ups, or site visit
                interactions
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper">
          <h2 className="comparison-headline">
            Here's the difference between {`${appName}`} and Apollo.io, and why you should pay attention
          </h2>
          <div className="comparison-body">
            <div className="comparison-info">
              <div>
                <p className="comparison-info-text">
                  Get more than an outbox. Consolidate your sales &amp; customer engagement tech stack in one place
                </p>
                <ul className="comparison-info-list-wrapper">
                  <li className="comparison-info-list-item">Multi-channel sequences &amp; campaigns,</li>
                  <li className="comparison-info-list-item">Shared inbox</li>
                  <li className="comparison-info-list-item">Outbound dialer</li>
                  <li className="comparison-info-list-item">Inbound call center software, &amp; SMS web messenger</li>
                </ul>
              </div>
              <p className="comparison-info-text">All in a single solution. Apollo.io can't do that.</p>
            </div>
            <div className="comparison-image-container">
              <Image src={featuresMainImage} alt="" />
            </div>
          </div>
        </div>
      </section>

      <div>
        {/* Second Comparison Showcase Section Starts */}
        <section className="comparison-section comparison-section-white section-wrapper">
          <div className="content-wrapper notop">
            <div className="comparison-body info-right">
              <div className="comparison-image-container">
                <Image src={teamImage} alt="" />
              </div>
              <div className="comparison-info">
                <h3 className="comparison-info-title">Teams that sell together win more deals</h3>
                <p className="comparison-info-text">
                  {`${appName}`} gives you a single view of each lead’s interaction with your business across channels
                  and teams, including website activities organized in a chronological timeline
                </p>
                <p className="comparison-info-text">
                  Not sure how to respond to an objection? Reps can @mention a teammate or manager to get instant help.
                  Share the highest performing templates and sequences with other reps to maximize close rate across the
                  organization
                </p>
                <Link href={sharedInboxPath} passHref>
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
                <h3 className="comparison-info-title">Get more done with flexible automation</h3>
                <p className="comparison-info-text">
                  {`${appName}`}'s rule engine allows you to create automated sequences targeting prospects and
                  customers at every stage of your pipeline. Whether it's website visitors, inactive customers, or leads
                  in your nurturing campaigns; you can rest easy knowing these deals won't fall through the cracks
                </p>
                <Link href={signUpPath} passHref>
                  <a className="button is-large">
                    <span>Try it now — it’s free</span>
                  </a>
                </Link>
                &nbsp; &nbsp;
                <Link href={signUpPath} passHref>
                  <a className="button is-large is-outlined">
                    <span>See it in action</span>
                  </a>
                </Link>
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
                <Image src={revenueImage} alt="" />
              </div>
              <div className="comparison-info">
                <h3 className="comparison-info-title">Generate predictable revenue</h3>
                <p className="comparison-info-text">
                  Features are great, and we have lots of it. What really matters to you though is making sure that reps
                  are closing deals faster. This is why we designed {`${appName}`} to save your reps 1-2 hours per day
                  through automation; they can spend 10 additional hours per week engaging prospects meaningfully
                </p>
                <ul className="comparison-info-list-wrapper">
                  <li className="comparison-info-list-item">
                    Retain 50% more trial signups with proactive lead engagement via email, SMS or calls
                  </li>
                  <li className="comparison-info-list-item">Increase your outbound response rates by 35%</li>
                  <li className="comparison-info-list-item">Achieve 15% lift in your email-to-demo conversion</li>
                  <li className="comparison-info-list-item">Save 10 hours per week by doing less manual work</li>
                </ul>
                <Link href={`${pricingPath}#roi-calculator`} passHref>
                  <a className="button is-large">
                    <span>Calculate your ROI</span>
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="comparison-features-section section-wrapper">
        <section className="content-wrapper">
          <h5 className="section-header-title">Here's why {`${appName}`} is the #1 alternative to Apollo.io</h5>
          <article className="features-comparison-table">
            <section className="features-comparison-tr">
              <p className="features-comparison-th for-title" />
              <p className="features-comparison-th for-feature">Apollo.io</p>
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
      {/* <SocialProof /> */}
      <ResourceSection posts={posts} />
      <SignupCta
        header="Ready to switch?"
        body={`Start with a free account. No demos or credit card required. Join the companies who seamlessly switched from Apollo.io to ${appName}.`}
      />
      <Footer />
    </>
  );
};

ApolloIoAlternative.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default ApolloIoAlternative;
