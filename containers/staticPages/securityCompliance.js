import { useMemo } from "react";
import PropTypes from "prop-types";

import Image from "../../components/image";
import tcpaImage from "../../public/images/tcpa.jpg";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import SignupCta from "../../components/layout/static/signupCta";
import ResourceSection from "../../components/layout/static/resourceSection";

const securityCompliance = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  const items = useMemo(
    () => [
      {
        heading: "Access controls",
        info: `${appName}’s identity provider enforces 2-factor authentication and automates user provisioning`
      },
      {
        heading: "Server security & monitoring",
        info: "Our server configuration uses well documented security guidelines, all changes to the infrastructure and security events are tracked and logged"
      },
      {
        heading: "Secure Infrastructure Provider",
        info: "Your customer data is hosted in US-based Amazon Web Services facilities that are physically secure with 24/7 surveillance"
      },
      {
        heading: "Data encryption in transit & at rest",
        info: `All ${appName} customer data is encrypted using TLS and AES-256`
      },
      {
        heading: "Data redundancy",
        info: "Fault tolerant infrastructure and databases that operate in a cluster configuration. Our application tier scales using load balancing technology that dynamically meets usage demand"
      },
      {
        heading: "Development process",
        info: `${appName} feature development is built on a documented SDLC process. We’ve set up internal controls to ensure that every product update is peer reviewed and deemed secure before deployment to production`
      }
    ],
    [appName]
  );

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section is-centered section-wrapper">
        <section className="content-wrapper">
          <section className="hero-section-text">
            <p className="tagline spaced">Security, Compliance & Data Protection</p>
            <h4 className="headline smaller notop">
              Keeping your customer data secure is our top priority at {`${appName}`}
            </h4>
          </section>
        </section>
      </article>
      <section className="numbered-list-section section-wrapper">
        <div className="content-wrapper">
          <div className="numbered-list-container">
            {items.map((item, index) => {
              return (
                <div key={index} className="numbered-list-item">
                  <div className="numbered-list-item-avatar">{index + 1}</div>
                  <div className="numbered-list-item-content">
                    <h3 className="numbered-list-title">{item.heading}</h3>
                    <p className="numbered-list-text-content">{item.info}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="additional-resources section-wrapper">
        <div className="content-wrapper">
          <div className="additional-resources-container">
            <h2 className="section-header">Additional resources</h2>
            <ul>
              <li className="additional-resources-list">Penetration testing</li>
              <li className="additional-resources-list">Vulnerability scanning</li>
              <li className="additional-resources-list">Distributed Denial-of-Service mitigation</li>
              <li className="additional-resources-list">Intrusion detection &amp; prevention systems</li>
              <li className="additional-resources-list">Security patch management</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="tcpa-section section-wrapper">
        <div className="content-wrapper">
          <h2 className="section-header">TCPA Compliance</h2>
          <p className="tcpa-text-content">
            {`${appName}`} is not an Automated Telephone Dialing System (ATDS) as it does not have the capacity for
            random or sequential phone number generation, which meets FCC’s test of human intervention and the Supreme
            Court’s test of random and sequential number
          </p>
        </div>
      </section>
      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body">
            <div className="comparison-image-container">
              <Image src={tcpaImage} alt="" />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">Key TCPA-compliant functionalities</h3>
              <ul className="comparison-info-list-wrapper">
                <li className="comparison-info-list-item">
                  Human intervention for manual dialing &amp; sending of messages, with built-in automation for
                  subscribed or opt-in lists
                </li>
                <li className="comparison-info-list-item">Content timing &amp; discretion control by agents</li>
                <li className="comparison-info-list-item">1-to-1 conversations between sender and recipient</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <ResourceSection posts={posts} />
      <SignupCta
        header="Ready to switch?"
        body={`Start with a free account. No demos or credit card required. Join hundreds of companies who seamlessly switched from Aircall to ${appName}`}
      />
      <Footer />
    </>
  );
};

securityCompliance.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default securityCompliance;
