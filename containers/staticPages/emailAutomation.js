import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import SignupCta from "../../components/layout/static/signupCta";
import indexVoiceImage from "../../public/images/index-voice.svg";
import eaUndoSendImage from "../../public/images/ea-undo-send.svg";
import eaRightTimeImage from "../../public/images/ea-right-time.svg";
import Testimonial from "../../components/layout/static/testimonial";
// import SocialProof from "../../components/layout/static/socialProof";
import WithCarousel from "../../components/layout/static/withCarousel";
import eaSafetyCheckImage from "../../public/images/ea-safety-check.svg";
import ResourceSection from "../../components/layout/static/resourceSection";
import eaTakeoutGuessworkImage from "../../public/images/ea-takeout-guesswork.svg";
import emailAutomationIllustrationImage from "../../public/images/email-automation-illustration.svg";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;

const items = [
  {
    heading: "Run sequences with smart A/B testing",
    info: "Create multi-step sequences that are triggered automatically (or manually) so your reps can spend more time engaging that are interested.",
    image: {
      link: "ea-sequence-testing.svg",
      alt: "sequence a/b testing image"
    }
  },
  {
    heading: "Connect multiple inboxes",
    info: "Connect one or more email inboxes, and assign them to individuals or teams within your organization — like your sales@ inbox. Set up assignment rules for inbound sales inquiries so nothing falls through the cracks.",
    image: {
      link: "ea-sequence-testing.svg",
      alt: "sequence a/b testing image"
    }
  },
  {
    heading: "Teams that sell together, win together",
    info: "Not sure how to respond to an objection? @mention your teammates or managers to get instant help inside the original email thread. No need to forward back and forth.",
    image: {
      link: "ea-sequence-testing.svg",
      alt: "sequence a/b testing image"
    }
  }
];

const EmailAutomation = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section text-left has-illustration section-wrapper">
        <section className="content-wrapper out">
          <section className="hero-section-text">
            <p className="tagline">Email Automation</p>
            <h4 className="headline">Send personalized emails and follow-ups that get replies</h4>
            <h6 className="subheading">
              Engage your prospects and nurture won customers at scale with automated drip campaigns
            </h6>

            <Link passHref href={signUpPath}>
              <a className="button is-large signup-cta">
                <span>Get Started — It’s Free</span>
                <i className="fa fa-chevron-right" />
              </a>
            </Link>

            <p className="login-cta">
              Already using {`${appName}`}?{" "}
              <Link passHref href={signInPath}>
                <a>Login</a>
              </Link>
            </p>
          </section>
          <section className="hero-section-media">
            <Image
              src={emailAutomationIllustrationImage}
              alt="illustration of a woman sending out a bird with an enveloped letter"
            />
          </section>
        </section>
      </article>

      <section className="highlighted-features-section nav-left section-wrapper">
        <section className="content-wrapper out">
          <WithCarousel>
            {({ position, setPosition }) => (
              <>
                <section className="feature-preview">
                  <div className="product-preview-item is-active">
                    <Image
                      alt={items[position].image.alt}
                      className="feature-preview-img"
                      src={`/images/${items[position].image.link}`}
                    />
                  </div>
                </section>
                <nav className="feature-preview-nav">
                  <section className="nav-indicator-wrapper">
                    {items.map((item, index) => {
                      const setActive = position === index ? "is-active" : "";
                      return (
                        <div
                          key={item.heading}
                          onClick={() => setPosition(index)}
                          className={`nav-indicator ${setActive}`}
                        />
                      );
                    })}
                  </section>
                  <ul>
                    {items.map((item, index) => {
                      const setActive = position === index ? "is-active" : "";
                      return (
                        <li key={item.heading} onClick={() => setPosition(index)} className={`nav-item ${setActive}`}>
                          <h6 className="nav-heading">{item.heading}</h6>
                          <p className="nav-info">{item.info}.</p>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </>
            )}
          </WithCarousel>
        </section>
      </section>

      <section className="feature-showcase-section section-wrapper">
        <section className="content-wrapper out">
          <section className="feature-showcase-media">
            <Image className="feature-showcase-img" alt="campaign performance stats" src={eaTakeoutGuessworkImage} />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Take the guess work out of your email engagement</h5>
            <p className="feature-showcase-details">
              Track how prospects are interacting with your emails, links or attachments, and create automated responses
              based on their behaviour
            </p>
          </section>
        </section>
      </section>

      <section className="feature-showcase-section info-left section-wrapper">
        <section className="content-wrapper out">
          <section className="feature-showcase-media">
            <Image src={eaRightTimeImage} className="feature-showcase-img" alt="man seating beside and hour-glass" />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Always send emails at the right time</h5>
            <p className="feature-showcase-details">
              See the best times to send emails based on previous campaigns. Compose your email at any time, and
              schedule it for later delivery to maximize response rates.
            </p>
          </section>
        </section>
      </section>

      <section className="feature-showcase-section section-wrapper">
        <section className="content-wrapper out">
          <section className="feature-showcase-media">
            <Image src={eaUndoSendImage} className="feature-showcase-img" alt="undo sent message interaction" />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Undo Send</h5>
            <p className="feature-showcase-details">
              Not sure if you sent the right message or attachment? Recall your 1-on-1 emails within 10 seconds of
              sending it out, so you can always put your best foot forward.
            </p>
          </section>
        </section>
      </section>

      <section className="feature-showcase-section info-left section-wrapper">
        <section className="content-wrapper out">
          <section className="feature-showcase-media">
            <Image alt="campaign exceptions cutout" className="feature-showcase-img" src={eaSafetyCheckImage} />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Safety check</h5>
            <p className="feature-showcase-details">
              Avoid sending emails to your competitors, prospects in an existing sequence or individuals that have
              opted-out of your campaigns.
              {`${appName}`} automatically keeps track of them so you don’t have to.
            </p>
          </section>
        </section>
      </section>

      <section className="features-group-section section-wrapper">
        <section className="content-wrapper out">
          <h6 className="features-group-heading">All the features you need to accelerate sales in your organization</h6>
          <section className="features-group-text-wrapper">
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Smart A/B testing</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Templates & Macros</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Link tracking</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>CRM integrations</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Tags</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Opt-out detection</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Out-of-office detection</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Positive response detection</span>
            </p>
          </section>
          <section className="features-group-media">
            <Image className="feature-showcase-img" alt="email automation flow chart" src={indexVoiceImage} />
          </section>
        </section>
      </section>
      <Testimonial />
      {/* <SocialProof /> */}
      <ResourceSection posts={posts} />
      <SignupCta />
      <Footer />
    </>
  );
};

EmailAutomation.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default EmailAutomation;
