import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import SignupCta from "../../components/layout/static/signupCta";
import Integrations from "../../components/layout/static/integrations";
import Testimonial from "../../components/layout/static/testimonial";
// import SocialProof from "../../components/layout/static/socialProof";
import ResourceSection from "../../components/layout/static/resourceSection";

const frontPath = getPath("frontPath").href;
const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;
const dialpadPath = getPath("dialpadPath").href;
const aircallPath = getPath("aircallPath").href;
const zendeskPath = getPath("zendeskPath").href;
const apolloIOPath = getPath("apolloIOPath").href;
const talkdeskPath = getPath("talkdeskPath").href;
const persistIQPath = getPath("persistIQPath").href;
const cloudtalkPath = getPath("cloudtalkPath").href;
const salesloftPath = getPath("salesloftPath").href;
const outreachIOPath = getPath("outreachIOPath").href;

const alternatives = [
  { name: "Aircall", path: aircallPath },
  { name: "Apollo.io", path: apolloIOPath },
  { name: "Cloudtalk", path: cloudtalkPath },
  { name: "Dialpad", path: dialpadPath },
  { name: "Front", path: frontPath },
  { name: "Outreach.io", path: outreachIOPath },
  { name: "PersistIQ", path: persistIQPath },
  { name: "Salesloft", path: salesloftPath },
  { name: "Talkdesk", path: talkdeskPath },
  { name: "Zendesk", path: zendeskPath }
];

const Alternatives = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section is-centered section-wrapper">
        <section className="content-wrapper">
          <section className="hero-section-text">
            <h4 className="headline">{`${appName}`} vs Alternatives</h4>
            <h6 className="subheading">See how we stack up against alternative solutions</h6>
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
          <section className="hero-section-media" />
        </section>
      </article>
      {/* Hero Section Ends */}

      {/* Comparison Showcase Section Starts */}
      <section className="section-wrapper comparison-list">
        <section className="content-wrapper">
          <div className="comparison-link-list-container">
            {alternatives.map((item, index) => {
              return (
                <Link href={item.path} key={index}>
                  <a className="link-list">
                    {`${appName} vs ${item.name}`} <i className="fa fa-chevron-right" />
                  </a>
                </Link>
              );
            })}
          </div>
        </section>
      </section>
      {/* Comparison Showcase Section Ends */}

      <Integrations />
      <Testimonial />
      {/* <SocialProof /> */}
      <ResourceSection posts={posts} />
      <SignupCta
        header="Ready To Switch?"
        body={`Start with a free account. No demos or credit card required. Join hundreds of companies who seamlessly switched to ${appName}`}
      />
      <Footer />
    </>
  );
};

Alternatives.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Alternatives;
