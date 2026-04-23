import PropTypes from "prop-types";

import CounterForm from "./counterForm";
import Header from "../../../components/layout/static/header";
import Footer from "../../../components/layout/static/footer";
import SignupCta from "../../../components/layout/static/signupCta";

// TODO test this You are – You're: “You're going to have a lot of fun with your new puppy.”
// TODo while the parts reduces quicker... seem the number of characters is still the same at 918.. is that right
const SmsCounter = ({ auth, organizationStat }) => {
  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <main>
        <CounterForm />
        {/* <article className="section-wrapper" id="terms-of-use">
          <section className="content-wrapper">
            <section className="legal-text-block">
              <h5 className="legal-text-headline">1. Introduction</h5>
              <p className="legal-text-paragraph">
                Please read these Terms of Use ("Terms", "Terms of Use")
                carefully before using the https://www.distrobird.com website
                (the "Service") operated by Tentie LLC. ("us", "we", or "our").
                <br />
                Your access to and use of the Service is conditioned upon your
                acceptance of and compliance with these Terms. These Terms apply
                to all visitors, users and others who wish to access or use the
                Service. <br />
                By accessing or using the Service you agree to be bound by these
                Terms. If you disagree with any part of the terms then you do
                not have permission to access the Service.
              </p>
            </section>
            <section className="legal-text-block">
              <h5 className="legal-text-headline">2. Accounts</h5>
              <p className="legal-text-paragraph">
                <strong>2.1</strong> When you create an account with us, you
                guarantee that you are above the age of 18, and that the
                information you provide us is accurate, complete, and current at
                all times. Inaccurate, incomplete, or obsolete information may
                result in the immediate termination of your account on the
                Service.
              </p>
              <p className="legal-text-paragraph">
                <strong>2.2</strong> You are responsible for maintaining the
                confidentiality of your account and password, including but not
                limited to the restriction of access to your computer and/or
                account. You agree to accept responsibility for any and all
                activities or actions that occur under your account and/or
                password, whether your password is with our Service or a
                third-party service. You must notify us immediately upon
                becoming aware of any breach of security or unauthorized use of
                your account.
              </p>
              <p className="legal-text-paragraph">
                <strong>2.3</strong> We reserve the right to refuse service,
                terminate accounts, remove or edit content in our sole
                discretion.
              </p>
              <p className="legal-text-paragraph">
                <strong>2.4</strong> You may not use as a username the name of
                another person or entity or that is not lawfully available for
                use, a name or trademark that is subject to any rights of
                another person or entity other than you, without appropriate
                authorization. You may not use as a username any name that is
                offensive, vulgar or obscene.
              </p>
            </section>
          </section>
        </article>
       */}
      </main>
      <SignupCta />
      <Footer />
    </>
  );
};

SmsCounter.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default SmsCounter;
