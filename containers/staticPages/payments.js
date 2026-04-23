import Link from "next/link";
import PropTypes from "prop-types";
import { Router } from "next/router";

import getPath from "../../config/url";
import Image from "../../components/image";
import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import SignupCta from "../../components/layout/static/signupCta";
import indexVoiceImage from "../../public/images/index-voice.svg";
import Testimonial from "../../components/layout/static/testimonial";
// import SocialProof from "../../components/layout/static/socialProof";
import paymentNetworksImage from "../../public/images/payment-networks.svg";
import ResourceSection from "../../components/layout/static/resourceSection";
import paymentsBackOfficeImage from "../../public/images/payments-back-office.svg";
import paymentsFirstPaymentImage from "../../public/images/payments-first-payment.svg";
import paymentsMakeItYourOwnImage from "../../public/images/payments-make-it-your-own.svg";
import paymentsCustomizedPaymentImage from "../../public/images/payments-customized-payment.svg";
import paymentsGetPaidImmediatelyImage from "../../public/images/payments-get-paid-immediately.svg";
import paymentsDigitalPhysicalProductsImage from "../../public/images/payments-digital-physical-products.svg";

const signInPath = getPath("signInPath").href;

const handleSignUpPath = () => {
  Router.push(getPath("signUpPath").as);
};

const Payments = ({ posts, auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <article className="hero-section section-wrapper">
        <section className="content-wrapper">
          <section className="hero-section-text">
            <p className="tagline">Payments</p>
            <h4 className="headline">Get paid immediately after you’ve closed a sale</h4>
            <h6 className="subheading">
              Accept one-time payments or recurring subscriptions using embeddable web forms or via SMS.
            </h6>
            <button type="button" onClick={handleSignUpPath} className="button is-large signup-cta">
              <span>Get Started — It’s Free</span>
              <i className="fa fa-chevron-right" />
            </button>
            <p className="login-cta">
              Already using {`${appName}`}?{" "}
              <Link passHref href={signInPath}>
                <a>Login</a>
              </Link>
            </p>
          </section>
          <section className="hero-section-media">
            <Image
              className="product-preview-img"
              alt="payment form with product image"
              src={paymentsGetPaidImmediatelyImage}
            />
          </section>
        </section>
      </article>

      <section className="feature-showcase-section section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-media">
            <Image
              src={paymentsFirstPaymentImage}
              className="feature-showcase-img"
              alt="woman with magic wand standing in front payment form image"
            />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Receive your first payment in 5 minutes or less</h5>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>No coding required</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>No merchant account required</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>PCI DSS compliant</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Fully hosted</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Web, mobile and SMS enabled</span>
            </p>
          </section>
        </section>
      </section>

      <section className="feature-showcase-section info-left section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-media">
            <Image
              alt="product list image"
              className="feature-showcase-img"
              src={paymentsDigitalPhysicalProductsImage}
            />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Works for both digital and physical products</h5>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Setup rules to deliver your digital product via email or SMS after a purchase is made</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Hide or display your total sales for each item to drive more purchases</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Create multiple payment forms for unique items, or attach multiple items to one payment form</span>
            </p>
          </section>
        </section>
      </section>

      <section className="feature-showcase-section section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-media">
            <Image
              alt="create payment form image"
              className="feature-showcase-img"
              src={paymentsCustomizedPaymentImage}
            />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Create a customized payment workflow</h5>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Add custom form fields to your checkout process</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Include flat rate or percentage based surcharges</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Set a fixed payment type: one-time vs recurring, or allow payers decide</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Give payers the option to cover the transaction fee</span>
            </p>
          </section>
        </section>
      </section>

      <section className="feature-showcase-section info-left section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-media">
            <Image alt="transactions stat image" className="feature-showcase-img" src={paymentsBackOfficeImage} />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">We handle the back-office tasks so you don’t have to</h5>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Send custom receipts and payment confirmations</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Automatically export to your accounting system</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Automated 2-day payouts</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Currency conversion</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Self-serve dashboard for your customers to track their payments</span>
            </p>
          </section>
        </section>
      </section>

      <section className="feature-showcase-section section-wrapper">
        <section className="content-wrapper">
          <section className="feature-showcase-media">
            <Image
              className="feature-showcase-img"
              src={paymentsMakeItYourOwnImage}
              alt="custom payment form and receipt image"
            />
          </section>
          <section className="feature-showcase-info">
            <h5 className="feature-showcase-headline">Make it your own</h5>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Use your company logo</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Embed the payment experience on your website</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Choose colors that match your brand</span>
            </p>
            <p className="feature-showcase-details has-checkmark">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#1B2027"
                />
              </svg>
              <span>Use your existing phone number to trigger SMS based payments</span>
            </p>
          </section>
        </section>
      </section>

      <section className="sms-payments-section for-payments section-wrapper">
        <section className="content-wrapper">
          <section className="sms-payments-head">
            <h5 className="section-header for-price">2.9% + $0.30</h5>
            <p className="sms-payments-info-top">PER SUCCESSFUL TRANSACTION</p>
          </section>
          <section className="sms-payments-info">
            <h5 className="section-header">Debit & Credit Cards</h5>
            <p className="sms-payments-info-bottom">
              We charge a percentage-based fee each time you accept a credit or debit card payment. The price is the
              same for all major cards, including American Express. There’s no additional fee for international cards,
              failed charges, or refunds.
            </p>
            <Image src={paymentNetworksImage} alt="" className="payment-networks" />
          </section>
        </section>
      </section>

      <section className="features-group-section section-wrapper">
        <section className="content-wrapper">
          <h6 className="features-group-heading">Perfect for businesses of all sizes</h6>
          <section className="features-group-text-wrapper">
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Agencies</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Co-working spaces</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Consultants</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Non-profits</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Service businesses</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Subscription clubs</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Attorneys</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Medical practices & Therapists</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Bookkeeping & Accounting firms</span>
            </p>
            <p className="features-group-text">
              <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4.49953 10.4521L1.39453 7.34713L2.80953 5.93213L4.49953 7.62713L9.43953 2.68213L10.8545 4.09713L4.49953 10.4521Z"
                  fill="#0F55EB"
                />
              </svg>
              <span>Child care centers & Daycares</span>
            </p>
          </section>
          <section className="features-group-media">
            <Image src={indexVoiceImage} alt="email automation flow chart" className="feature-showcase-img" />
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

Payments.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  posts: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Payments;
