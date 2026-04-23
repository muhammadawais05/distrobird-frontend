import PropTypes from "prop-types";

import Image from "../../components/image";
import dvcImage from "../../public/images/dvc.png";
import africaImage from "../../public/images/africa.svg";
import canadaImage from "../../public/images/canada.svg";
import Header from "../../components/layout/static/header";
import useAppName from "../../components/hooks/useAppName";
import Footer from "../../components/layout/static/footer";
import aboutUsImage from "../../public/images/about-us.jpg";
import ukraineImage from "../../public/images/ukraine.svg";
import excellenceImage from "../../public/images/excellence.svg";
import relentlessImage from "../../public/images/relentless.svg";
import SignupCta from "../../components/layout/static/signupCta";
import washingtonImage from "../../public/images/washington.svg";
import customerObImage from "../../public/images/customer-ob.svg";
import slowVenturesImage from "../../public/images/slow-ventures.png";
import ResourceSection from "../../components/layout/static/resourceSection";
import fuelCapitalLogoImage from "../../public/images/fuel-capital-logo.png";
import upsideParnerdshipLogoImage from "../../public/images/upside-parnerdship-logo.png";

const AboutUsPage = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section is-centered section-wrapper">
        <section className="content-wrapper">
          <section className="hero-section-text">
            <h4 className="headline">We eliminate communication friction between organizations and their customers</h4>
          </section>
        </section>
      </article>

      <section className="comparison-section comparison-section-white section-wrapper">
        <div className="content-wrapper notop">
          <div className="comparison-body info-right">
            <div className="comparison-image-container">
              <Image alt="" className="hero-img" src={aboutUsImage} />
            </div>
            <div className="comparison-info">
              <h3 className="comparison-info-title">What we do</h3>
              <p className="comparison-info-text">
                {`${appName}`} is an end-to-end engagement platform for every customer facing role within organizations,
                including sales, support and customer success.
              </p>
              <p className="comparison-info-text">
                We aggregate the different workflows these teams need across channels (email, phone, SMS) to provide a
                holistic engagement tool that significantly increases productivity, creates stronger relationships, and
                provides a clearer picture of each customer’s journey through the funnel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement Showcase Section Ends */}

      {/* Progress Strip Section Starts */}
      <article className="progress-strip-section section-wrapper">
        <section className="content-wrapper">
          <div className="progress-strip-info">
            <div className="strip-info-group">
              <h5 className="strip-info-text">60M+</h5>
              <p className="strip-info-subtext">Conversations and counting</p>
            </div>
            <div className="strip-info-group">
              <h5 className="strip-info-text">2M+</h5>
              <p className="strip-info-subtext">Customers engaged</p>
            </div>
            <div className="strip-info-group">
              <h5 className="strip-info-text">
                <small>$</small>10M+
              </h5>
              <p className="strip-info-subtext">Revenue generated for customers</p>
            </div>
          </div>
        </section>
      </article>

      {/* Progress Strip Section Ends */}

      {/* Our Values Section Starts */}
      <section className="magic-steps-section section-wrapper">
        <h5 className="section-header">Our values</h5>
        <section className="content-wrapper for-values">
          <section className="magic-step-card no-transform notop">
            <div className="magic-step-icon-container">
              <Image alt="excellence" className="magic-step-icon" src={excellenceImage} />
            </div>
            <h6 className="magic-step-heading">Excellence</h6>
            <p className="magic-step-info">
              At {`${appName}`}, every detail matters. We pursue product goals, customer interactions and team
              engagements with this guiding principle
            </p>
          </section>
          <section className="magic-step-card no-transform notop">
            <div className="magic-step-icon-container">
              <Image alt="customer" className="magic-step-icon" src={customerObImage} />
            </div>
            <h6 className="magic-step-heading">Customer Obsession</h6>
            <p className="magic-step-info">
              We evaluate every decision on the basis of how it impacts our customers, and measure success by how well
              our customers are doing
            </p>
          </section>
          <section className="magic-step-card no-transform notop">
            <div className="magic-step-icon-container">
              <Image alt="relentless" className="magic-step-icon" src={relentlessImage} />
            </div>
            <h6 className="magic-step-heading">Relentless</h6>
            <p className="magic-step-info">
              We have a healthy habit of facing down challenges until we win, no matter the size of the risk or how long
              it takes
            </p>
          </section>
        </section>
      </section>
      {/* Our Values Section Ends */}

      <section className="social-proof-section for-accelerators section-wrapper">
        <section className="content-wrapper">
          <h6 className="section-header small">Our investors</h6>
          <ul className="logo-quilt">
            <li className="logo-quilt-item">
              <Image alt="Velocity accelerator logo" src={fuelCapitalLogoImage} />
            </li>
            <li className="logo-quilt-item">
              <Image src={dvcImage} alt="Accelerator centre logo" />
            </li>
            <li className="logo-quilt-item">
              <Image alt="Communitech logo" src={upsideParnerdshipLogoImage} />
            </li>
            <li className="logo-quilt-item">
              <Image alt="Accelerator centre logo" src={slowVenturesImage} />
            </li>
          </ul>
        </section>
      </section>

      <section className="location-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="section-header">Where we work</h6>
          <p className="location-subtitle">100% distributed team</p>
          <div className="location-list-wrapper">
            <div className="location-list-item">
              <Image src={washingtonImage} alt="" />
              <span>Washington, DC</span>
            </div>
            <div className="location-list-item">
              <Image src={africaImage} alt="" />
              <span>Lagos, Nigeria</span>
            </div>
            <div className="location-list-item">
              <Image src={canadaImage} alt="" />
              <span>Toronto, ON</span>
            </div>
            <div className="location-list-item">
              <Image src={ukraineImage} alt="" />
              <span>Lviv, Ukraine</span>
            </div>
          </div>
        </section>
      </section>

      {/* Careers Section Starts */}
      <section className="careers-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="section-header">Careers</h6>
          <p className="careers-desc">
            We are a diverse group of people passionate about helping businesses solve hard problems. We also love cake
            (who doesn’t?), making music and competitive trivia. Interested in building the future of customer
            communication with us? Send us your resume & cover letter
          </p>
          <button type="button" className="button is-large">
            <span>Join {`${appName}`}</span>
            <i className="fa fa-chevron-right" />
          </button>
        </section>
      </section>
      <ResourceSection posts={posts} />
      <SignupCta
        body={`Try ${appName} on your own. No demos or calls with our sales team required. Early Stage company? Your first 5,000 emails are on us. Start with a free account.`}
      />
      <Footer />
    </>
  );
};

AboutUsPage.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default AboutUsPage;
