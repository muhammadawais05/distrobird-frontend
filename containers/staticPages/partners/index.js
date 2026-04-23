import PropTypes from "prop-types";

import PartnersTab from "./partnersTab";
import Image from "../../../components/image";
import Header from "../../../components/layout/static/header";
import Footer from "../../../components/layout/static/footer";
import useAppName from "../../../components/hooks/useAppName";
import SignupCta from "../../../components/layout/static/signupCta";
import Testimonial from "../../../components/layout/static/testimonial";
import Integrations from "../../../components/layout/static/integrations";
import ResourceSection from "../../../components/layout/static/resourceSection";

import partnerIllusImage from "../../../public/images/partner-illus.jpg";

const PartnersPage = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section section-wrapper">
        <section className="content-wrapper content-wrapper">
          <section className="hero-section-text">
            <h4 className="headline">{`${appName}`} &amp; Co.</h4>
            <h6 className="subheading">
              Our partner program is designed from the ground-up to help you grow your business and make your customers
              successful
            </h6>
            <a className="button is-dark is-large signup-cta">
              <span>Join the partnership</span>
              <i className="fa fa-chevron-right" />
            </a>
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
            <Image alt="" className="r-img" src={partnerIllusImage} />
          </section>
        </section>
      </article>
      <PartnersTab />
      <Integrations />
      <Testimonial />
      <ResourceSection posts={posts} />
      <SignupCta />
      <Footer />
    </>
  );
};

PartnersPage.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default PartnersPage;
