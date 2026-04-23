import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import HomeHeroBottom from "./homeHeroBottom";
import Stats from "../../components/layout/static/stats";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import campScrnImage from "../../public/images/camp-scrn.jpg";
import SignupCta from "../../components/layout/static/signupCta";
import subscriptionImage from "../../public/images/subscription.jpg";
import Testimonial from "../../components/layout/static/testimonial";
import Integrations from "../../components/layout/static/integrations";
import ResourceSection from "../../components/layout/static/resourceSection";
import FeaturedProducts from "../../components/layout/static/featuredProducts";
import TrustedCompanies from "../../components/layout/static/trustedCompanies";

const salesPath = getPath("salesPath").href;
const signUpPath = getPath("signUpPath").href;
const b2bSaasPath = getPath("b2bSaasPath").href;
const callCenterPath = getPath("callCenterPath").href;
const customerSuccessPath = getPath("customerSuccessPath").href;
const customerSupportPath = getPath("customerSupportPath").href;
const staffRecruitingPath = getPath("staffRecruitingPath").href;
const politicsAdvocacyCampaignsPath = getPath("politicsAdvocacyCampaignsPath").href;

const HomePage = ({ posts, auth, organizationStat }) => (
  <>
    <Header auth={auth} organizationStat={organizationStat} />
    <article className="hero-section section-wrapper">
      <section className="content-wrapper in">
        <section className="hero-section-text">
          <h4 className="headline header-style">Manage your entire sales motion in one place</h4>
          <h6 className="subheading">
            Sequences, cloud call center, shared inbox, form tracking and more — on a single platform. Double your sales
            team’s output with fewer tools.
          </h6>
          <br />
          <HomeHeroBottom />
        </section>
        <section className="hero-section-media">
          <Image alt="hero" className="full-width" src={subscriptionImage} />
        </section>
      </section>
    </article>

    <TrustedCompanies />
    <FeaturedProducts />
    <Stats />

    <section className="mockup-section section-wrapper grey">
      <section className="content-wrapper">
        <h5 className="section-header">Experience Distrobird Today</h5>
        <Link passHref href={signUpPath}>
          <a className="is-black  button is-large">Get started — It’s Free</a>
        </Link>
        <Image src={campScrnImage} alt="campaign view" className="mockup-media" />
      </section>
    </section>

    <section className="section-wrapper why-section">
      <div className="content-wrapper">
        <div className="why-section-wrapper">
          <div className="why-section-header-container">
            <h3 className="why-section-header">Why choose Distrobird?</h3>
            <p>
              Built for fast-growing small businesses looking to grow revenues with stitching together overpriced
              enterprise sales tools
            </p>
            <br />
            <Link passHref href={signUpPath}>
              <a className="button is-large cta-btn btn-green">
                <span>See Distrobird in action</span>
                <i className="fas fa-chevron-right" />
              </a>
            </Link>
          </div>
          <div className="why-section-list">
            <div className="why-section-list-item">
              <h5 className="why-section-list-item-title">Free</h5>
              <p>
                Start using Distrobird 100% free, with unlimited teams and users. Upgrade to advanced features to match
                your growth
              </p>
            </div>
            <div className="why-section-list-item">
              <h5 className="why-section-list-item-title">Self-serve</h5>
              <p>
                Get started on your own terms. No demo or credit card required. You can reach out to our team only if
                you need to
              </p>
            </div>
            <div className="why-section-list-item">
              <h5 className="why-section-list-item-title">Education &amp; Training</h5>
              <p>
                Join our bi-weekly webinars to learn how Distrobird can help your business scale customer acquisition.
                From initial setup to campaign tips and tricks, our team is available to help you succeed
              </p>
            </div>
            <div className="why-section-list-item">
              <h5 className="why-section-list-item-title">Multi-tenancy</h5>
              <p>
                Set up your inbound and outbound sales teams, or customer success roles with granular role-based access
                control. Give your customer facing teams all the tools they need in one place
              </p>
            </div>
            <div className="why-section-list-item">
              <h5 className="why-section-list-item-title">Easy Migration</h5>
              <p>
                Our customer success team is available to help you import your customer or prospect list, CRM data,
                templates, automations and more for free
              </p>
            </div>
            <div className="why-section-list-item">
              <h5 className="why-section-list-item-title">Easy Deployment</h5>
              <p>
                Roll-out Distrobird in a matter of hours. Our customer success team is available to help you migrate or
                import your data for free
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="usecases-section section-wrapper">
      <div className="content-wrapper">
        <h3 className="usecase-header">Who is Distrobird for</h3>
        <p className="section-header-sub-text">
          Any business looking to streamline their customer or prospect engagement can use Distrobird. However, these
          teams get the quickest value and ROI
        </p>
        <div className="usecase-list">
          <Link passHref href={b2bSaasPath}>
            <div className="usecase-list-item">
              <span> B2B SaaS </span>
              &nbsp;
              <span className="usecase-list-item-icon">
                <i className="fa fa-angle-right" />
              </span>
            </div>
          </Link>

          <Link passHref href={staffRecruitingPath}>
            <div className="usecase-list-item">
              <span> Staffing &amp; Recruiting </span>
              &nbsp;
              <span className="usecase-list-item-icon">
                <i className="fa fa-angle-right" />
              </span>
            </div>
          </Link>
          <Link passHref href={politicsAdvocacyCampaignsPath}>
            <div className="usecase-list-item">
              <span> Policy, Advocacy &amp; Campaigns </span>
              &nbsp;
              <span className="usecase-list-item-icon">
                <i className="fa fa-angle-right" />
              </span>
            </div>
          </Link>
          <Link passHref href={salesPath}>
            <div className="usecase-list-item">
              <span> Sales &amp; Marketing Agencies </span>
              &nbsp;
              <span className="usecase-list-item-icon">
                <i className="fa fa-angle-right" />
              </span>
            </div>
          </Link>
          <Link passHref href={salesPath}>
            <div className="usecase-list-item">
              <span> Sales teams (Inbound, outbound or remote) </span>
              &nbsp;
              <span className="usecase-list-item-icon">
                <i className="fa fa-angle-right" />
              </span>
            </div>
          </Link>
          <Link passHref href={customerSupportPath}>
            <div className="usecase-list-item">
              <span> Customer Support </span>
              &nbsp;
              <span className="usecase-list-item-icon">
                <i className="fa fa-angle-right" />
              </span>
            </div>
          </Link>
          <Link passHref href={customerSuccessPath}>
            <div className="usecase-list-item">
              <span> Customer Success </span>
              &nbsp;
              <span className="usecase-list-item-icon">
                <i className="fa fa-angle-right" />
              </span>
            </div>
          </Link>
          <Link passHref href={callCenterPath}>
            <div className="usecase-list-item">
              <span> Call Center </span>
              &nbsp;
              <span className="usecase-list-item-icon">
                <i className="fa fa-angle-right" />
              </span>
            </div>
          </Link>
          <div className="usecase-list-item">
            <span> Financial Services </span>
          </div>
          <div className="usecase-list-item">
            <span> Insurance </span>
          </div>
          <div className="usecase-list-item">
            <span> Real Estate </span>
          </div>
        </div>
      </div>
    </section>

    <Integrations />

    <Testimonial />
    <ResourceSection posts={posts} />
    <SignupCta buttonText="Get Started &mdash; It's free" />
    <Footer />
  </>
);

HomePage.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default HomePage;
