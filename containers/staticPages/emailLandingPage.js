import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useEffect, useState } from "react";

import Image from "../../components/image";
import HomeHeroBottom from "./homeHeroBottom";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import useIsClient from "../../components/hooks/useIsClient";
import animLogoImage from "../../public/images/anim-logo.svg";
import SignupCta from "../../components/layout/static/signupCta";
import Testimonial from "../../components/layout/static/testimonial";
// import SocialProof from "../../components/layout/static/socialProof";
import Integrations from "../../components/layout/static/integrations";
import ResourceSection from "../../components/layout/static/resourceSection";
import getEmailLandingPage from "../../actions/utilities/getEmailLandingPage";
import FeaturedSolutions from "../../components/layout/static/featuredSolutions";
import onlineConversationImage from "../../public/images/online-conversation.jpg";

const EmailLandingPage = ({ posts, auth, getEmailLandingPage, organizationStat }) => {
  const isClient = useIsClient();
  const appName = useAppName();

  const uid = useMemo(() => {
    if (isClient) {
      const searchParams = new URLSearchParams(window.location.search);
      return searchParams.get("uid")?.trim();
    }
  }, [isClient]);

  const [fetching, setFetching] = useState(false);
  const [organizationName, setOrganizationName] = useState();

  useEffect(() => {
    setFetching(!!uid);
  }, [uid]);

  useEffect(() => {
    if (uid && fetching) {
      getEmailLandingPage({ uid })
        .then((res) => {
          if (res?.name) {
            setOrganizationName(res.name);
            localStorage.setItem("ResourceToken", uid);
          }
        })
        .finally(() => setFetching(false));
    }
  }, [uid, fetching, getEmailLandingPage]);

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section section-wrapper">
        <section className="content-wrapper in">
          <section className="hero-section-text">
            <h4 className="headline header-style">
              See how{" "}
              <span className="dynamic-name">{organizationName ? `${organizationName}` : "thousands of teams"}</span>
              {organizationName ? " uses " : " use "}
              {appName} to automate sales &amp; manage support conversations for free
            </h4>
            <h6 className="subheading">
              End-to-end customer engagement platform for sales, support and customer success
            </h6>

            <HomeHeroBottom />
          </section>
          <section className="hero-section-media">
            <Image alt="hero" className="full-width" src={onlineConversationImage} />
          </section>
        </section>
      </article>

      <FeaturedSolutions />
      <Integrations />

      <Testimonial />
      {/* <SocialProof /> */}
      <ResourceSection posts={posts} />
      <SignupCta />
      <Footer />
      {fetching && (
        <div className="page-loader">
          <div className="page-loader-content">
            <Image alt="logo" className="bounce-2" src={animLogoImage} />
            <h2 className="h2">Loading...</h2>
          </div>
        </div>
      )}
    </>
  );
};

EmailLandingPage.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  getEmailLandingPage: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getEmailLandingPage })(EmailLandingPage);
