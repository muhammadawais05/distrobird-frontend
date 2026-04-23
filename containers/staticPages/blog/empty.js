import PropTypes from "prop-types";

import Top from "./top";
import Header from "./header";
import Footer from "./footer";
import GetStarted from "./getStarted";
import Image from "../../../components/image";

import onboardingLoadingInboxImage from "../../../public/images/onboarding-loading-inbox.svg";

const Component = ({ auth }) => {
  const onReload = () => window.location.reload();

  return (
    <>
      <section className="home">
        <div className="top-scroll-bar" />
        <div id="wrapper">
          {/* <!-- Top Nav Starts --> */}
          <Header auth={auth} />
          {/* <!-- Top Nav Ends --> */}
          <main id="content">
            <div className="container">
              <section className="d-flex flex-column justify-content-center">
                <Image alt="" className="w-25 m-auto" src={onboardingLoadingInboxImage} alt="icon" />
                <h3 className="entry-title mb-1 text-center">We're unable to fetch articles at this time</h3>
                <p className="entry-excerpt mb-3 text-center">Please try again later or refresh page</p>
                <button type="button" onClick={onReload} className="btn-lrg btn-success text-center m-auto">
                  Refresh page
                </button>
              </section>
            </div>
          </main>
          <GetStarted />
          <Footer />
        </div>
        {/* <!--#wrapper--> */}
        <Top />
      </section>
      {/* <!--Scripts--> */}
    </>
  );
};

Component.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Component;
