import Link from "next/link";
import { useMemo } from "react";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import freeImage from "../../public/images/free.svg";
import whyUiImage from "../../public/images/why-ui.jpg";
import deployImage from "../../public/images/deploy.svg";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import whyDistroImage from "../../public/images/why-distro.jpg";
import selfServeImage from "../../public/images/self-serve.svg";
import SignupCta from "../../components/layout/static/signupCta";
import streamLinedImage from "../../public/images/stream-lined.jpg";
import Testimonial from "../../components/layout/static/testimonial";
import Integrations from "../../components/layout/static/integrations";
import learningCurveImage from "../../public/images/learning-curve.png";
// import SocialProof from "../../components/layout/static/socialProof";
import ResourceSection from "../../components/layout/static/resourceSection";
import distrobirdVectorImage from "../../public/images/distrobird-vector.jpg";

const features = [
  "Shared Inbox",
  "Multi-channel sequences & campaigns",
  "SMS web messenger",
  "Form tracking",
  "Outbound dialer, &",
  "Inbound call center software"
];

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;

const WhyDistrobird = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  const items = useMemo(
    () => [
      {
        title: "Multi-tenancy",
        body: "Set up sales, support and customer success roles with granular role-based access control. Give your customer facing teams all the features they need to grow your business"
      },
      {
        title: "Easy migration",
        body: "Our customer success team is available to help you import your customer or contact list, CRM data, templates, and automations for free"
      },
      {
        title: "Education & training",
        body: `Join our weekly webinars to learn how ${appName} can help your business scale customer acquisition. From initial setup to campaign tips and tricks, our team is available to help you succeed`
      }
    ],
    [appName]
  );

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section section-wrapper">
        <section className="content-wrapper has-vector-img">
          <section className="hero-section-text">
            <h4 className="headline header-style">Why {`${appName}`}?</h4>
            <h6 className="subheading">
              {`${appName}`} integrates all the features and workflows you need to seamlessly manage sales, support and
              customer success without buying 5 different tools
            </h6>
            <br />
            <Link passHref href={signUpPath}>
              <a className="button is-large signup-cta is-dark rounded-0">
                <span>Get Started — It's Free</span>
                <i className="fa fa-chevron-right" />
              </a>
            </Link>
            <p className="login-cta">
              Already using {`${appName}`}?{" "}
              <Link passHref href={signInPath}>
                <a>Sign In</a>
              </Link>
            </p>
            <div className="hero-section-info">
              <div className="hero-section-info-item">
                <h3>60M+</h3>
                <span>Conversations &amp; counting</span>
              </div>
              <div className="hero-section-info-item">
                <h3>$10M</h3>
                <span>In revenue generated for customers</span>
              </div>
            </div>
          </section>
          <section className="hero-section-media">
            <Image alt="hero" className="full-width" src={whyDistroImage} />
          </section>
        </section>
      </article>

      <section className="magic-steps-section section-wrapper">
        <section className="content-wrapper">
          <section className="magic-step-card no-transform">
            <div className="magic-step-icon-container">
              <Image alt="" className="magic-step-icon" src={freeImage} />
            </div>
            <h6 className="magic-step-heading">Free</h6>
            <p className="magic-step-info">
              Start using {`${appName}`} 100% free, with unlimited teams and users. Upgrade to advanced features to
              match your growth
            </p>
          </section>
          <section className="magic-step-card  no-transform">
            <div className="magic-step-icon-container">
              <Image alt="" className="magic-step-icon" src={selfServeImage} />
            </div>
            <h6 className="magic-step-heading">Self-serve</h6>
            <p className="magic-step-info">
              Get started on your own terms. No demo or credit card required. You can reach out to our team only if you
              need to
            </p>
          </section>
          <section className="magic-step-card  no-transform">
            <div className="magic-step-icon-container">
              <Image alt="" className="magic-step-icon" src={deployImage} />
            </div>
            <h6 className="magic-step-heading">Easy deployment</h6>
            <p className="magic-step-info">
              Roll-out {`${appName}`} in a matter of hours. Our customer success team is available to help you migrate
              or import your data for free
            </p>
          </section>
        </section>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop nobottom">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={streamLinedImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Designed with zero bloat</h3>
              <p className="comparison-info-text">
                {`${appName}`} is beautifully designed to declutter your prospect and customer engagement workflow.
                Every feature is optimized to put your customers first, and enable your team interact with them
                seamlessly regardless of channel
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper">
          <h2 className="comparison-headline">All-in-one solution for customer engagement</h2>
          <div className="comparison-body info-right">
            <div className="comparison-info">
              <p className="comparison-info-text bold">Consolidate your customer engagement tech stack in one place:</p>
              <ul className="comparison-info-list-wrapper">
                {features.map((item, index) => (
                  <li key={index} className="comparison-info-list-item">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="comparison-info-text">
                All in a single solution. Give your revenue team a fully integrated customer engagement platform that
                captures a customer’s path from sales, support through retention without relying on heavy integrations
                across multiple products
              </p>
            </div>
            <div className="comparison-image-container">
              <Image src={whyUiImage} alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="steps-section section-wrapper no-background notop">
        <section className="content-wrapper swiped">
          <div className="steps-tabs-media left">
            <Image src={distrobirdVectorImage} alt="voice" />
          </div>
          <div className="steps-tabs-content right">
            <div className="steps-tabs-content-inner-wrapper">
              {items.map((item, index) => (
                <div key={index} className="steps-tabs left">
                  <h5 className="steps-heading">{item.title}</h5>
                  <p className="steps-text-content">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image src={learningCurveImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Hands-on implementation and onboarding</h3>
              <p className="comparison-info-text">
                For larger teams of 50 or more users, a dedicated customer success rep will provide all the support you
                need to implement {`${appName}`}
                across your organization and ramp up in a matter of days
              </p>
              <Link passHref href={signInPath}>
                <a className="button is-large">
                  <span>Get started — It’s free</span>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Integrations />
      <Testimonial />
      <ResourceSection posts={posts} />
      <SignupCta
        header="Ready to switch?"
        body={`Start with a free account. No demos or credit card required. Join the companies who seamlessly switched from PersistIQ to ${appName}`}
      />
      <Footer />
    </>
  );
};

WhyDistrobird.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default WhyDistrobird;
