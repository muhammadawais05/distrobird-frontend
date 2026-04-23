import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import indexVoiceImage from "../../public/images/index-voice.svg";
import outboundLeaderboardImage from "../../public/images/outbound-leaderboard.svg";
import outboundCallCampaignsImage from "../../public/images/outbound-call-campaigns.svg";
import outboundVoiceIllustrationImage from "../../public/images/outbound-voice-illustration.svg";
import outboundMultiStepWorkflowsImage from "../../public/images/outbound-multi-step-workflows.svg";

import SignupCta from "../../components/layout/static/signupCta";
import Testimonial from "../../components/layout/static/testimonial";
// import SocialProof from "../../components/layout/static/socialProof";
import ResourceSection from "../../components/layout/static/resourceSection";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;

const OutboundVoice = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section text-left has-illustration section-wrapper">
        <section className="content-wrapper">
          <section className="hero-section-text">
            <p className="tagline">Outbound Voice</p>
            <h4 className="headline">Automated outbound dialing to help your reps reach more leads</h4>
            <h6 className="subheading">
              Increase your outbound call volume, while reducing the time it takes to make them
            </h6>
            <Link passHref href={signUpPath}>
              <a type="button" className="button is-large signup-cta">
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
              src={outboundVoiceIllustrationImage}
              alt="fisherman holding a big swordfish and a fishing line illustration"
            />
          </section>
        </section>
      </article>

      <section className="feature-showcase-section info-left section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-media">
            <Image alt="call campaign" className="feature-showcase-img" src={outboundCallCampaignsImage} />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Get through your list faster using call campaigns</h5>
            <p className="feature-showcase-details">
              Automatically triggered calls mean 3x more conversations per day per rep. Create call campaigns and assign
              them to individuals or specific teams within your sales organization.
            </p>
          </section>
        </section>
      </section>

      <section className="feature-showcase-section section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-media">
            <Image
              alt="rules engine flow chart"
              className="feature-showcase-img"
              src={outboundMultiStepWorkflowsImage}
            />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Save time with multi-step workflows</h5>
            <p className="feature-showcase-details">
              Use {`${appName}`}’s robust rule engine to trigger actions based on the call status, purpose, disposition
              and recorded sentiment; reducing manual follow-up tasks for dropped calls, no answer, dead air calls, etc.
            </p>
          </section>
        </section>
      </section>

      <section className="feature-showcase-section info-left section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-media">
            <Image
              src={outboundLeaderboardImage}
              className="feature-showcase-img"
              alt="call recordings and transcripts"
            />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">See what’s working</h5>
            <p className="feature-showcase-details">
              Use audio transcripts to better understand recurring themes between your reps’ conversations. Diarized
              audio recordings make it easy for you to coach them on your sales/support processes.
            </p>
          </section>
        </section>
      </section>

      <section className="feature-showcase-section section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-media">
            <Image alt="leaderboard" className="feature-showcase-img" src={outboundLeaderboardImage} />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Analytics to help you improve outcomes</h5>
            <p className="feature-showcase-details">
              Make data driven decisions based on individual rep productivity, and benchmark their performance using our
              built in leaderboard. Understand how many calls resulted in demos and closed deals — all from one
              dashboard.
            </p>
          </section>
        </section>
      </section>

      <section className="sign-up-cta-section is-colored section-wrapper">
        <section className="content-wrapper">
          <section className="cta-desc">
            <h6 className="cta-desc-heading">How we use outbound calls at {`${appName}`}</h6>
            <p className="cta-desc-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Cold outreach & lead qualification</span>
            </p>
            <p className="cta-desc-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Email campaign follow-ups</span>
            </p>
            <p className="cta-desc-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Customer interviews and quarterly check-ins</span>
            </p>
          </section>
          <section className="cta-btn-wrapper">
            <Link passHref href={signUpPath}>
              <a className="button is-large cta-btn">
                <span>Try it Now — It’s Free</span>
              </a>
            </Link>
            <p className="cta-info">No credit card required • cancel anytime</p>
          </section>
        </section>
      </section>

      <section className="features-group-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="features-group-heading">All the features you need to conquer outbound calls</h6>
          <section className="features-group-text-wrapper">
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Global calling using localized numbers</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Speech diarization</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Call recording</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Call transcription</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Tag call transcripts</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Integrated DNC lists</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Robust reporting per rep</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Use your existing phone number</span>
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

OutboundVoice.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default OutboundVoice;
