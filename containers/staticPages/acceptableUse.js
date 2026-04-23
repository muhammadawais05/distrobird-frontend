import PropTypes from "prop-types";

import Header from "../../components/layout/static/header";
import useAppName from "../../components/hooks/useAppName";
import Footer from "../../components/layout/static/footer";
import TermsHeader from "../../components/layout/static/termsHeader";

const AcceptableUse = ({ auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <TermsHeader />
      <article id="acceptable-use" className="section-wrapper">
        <section className="content-wrapper">
          <section className="legal-text-block">
            <h5 className="legal-text-headline">1. Acceptable Use Policy</h5>
            <p className="legal-text-paragraph">
              <strong>1.1</strong> The following shall apply to and govern your use of {`${appName}`}. ("Tentie LLC”)’s
              ("we", "us", "{`${appName}`}
              ", "our" or "company") Services (“Services”). The Services may not be used in any manner that: (i) is
              illegal; (ii) is non-compliant with accepted industry best practice guidelines, (iii) disrupts or damages
              any of company’s computer systems or network or other parties’ computer systems and networks, or (iv)
              violates any person’s rights. If you do not agree to this Policy, do not use {`${appName}`} ("Tentie
              LLC)'s services.
            </p>
            <p className="legal-text-paragraph">
              <strong>1.2</strong> The company in its sole discretion shall determine whether there has been a violation
              of this Policy, and reserves the right to amend this Policy from time to time.
            </p>

            <p className="legal-text-paragraph">
              <strong>1.3</strong> The following list of prohibited uses listed below should not be considered
              exhaustive. Prohibited uses include use of {`${appName}`} to:
            </p>

            <p className="legal-text-paragraph">
              <strong>a.</strong> Engage in any messaging in violation of any relevant laws or regulations (which may
              include and are not limited to, the Telephone Consumer Protection Act and the Do Not Call provisions of
              the Telemarketing Sales Rule)
            </p>

            <p className="legal-text-paragraph">
              <strong>b.</strong> Engage in any messaging that is offensive, obscene, libelous, defamatory, fraudulent,
              abusive, or contains tortious material.
            </p>

            <p className="legal-text-paragraph">
              <strong>c.</strong> Engage in messaging that is unsuitable for minors.
            </p>

            <p className="legal-text-paragraph">
              <strong>d.</strong> Engage in messaging that promotes, incites or instructs on criminal matters.
            </p>

            <p className="legal-text-paragraph">
              <strong>e.</strong> Engage in messaging that is false, misleading or deceptive, or likely to mislead or
              deceive.
            </p>

            <p className="legal-text-paragraph">
              <strong>f.</strong> Engage in messaging that infringes the intellectual property rights or other rights of
              a third party.
            </p>

            <p className="legal-text-paragraph">
              <strong>g.</strong> Engage in messaging that is otherwise unlawful.
            </p>

            <p className="legal-text-paragraph">
              <strong>h.</strong> You agree to immediately honor any opt-out request from your subscribers and/or
              recipients or stop further messaging (e.g., any “STOP” messages), and desist from sending any further
              message following receipt of any such opt-out or stop request.
            </p>

            <p className="legal-text-paragraph">
              <strong>i.</strong> Violation of this Policy may result in termination or suspension of all services
              provided by the company and may also result in civil, criminal, or administrative liability or penalties
              against the client and those assisting the client.
            </p>

            <p className="legal-text-paragraph">
              <strong>j.</strong> Any failure to enforce this Policy does not amount to a waiver of the company's
              rights.
            </p>
          </section>
          <section className="legal-text-block">
            <h5 className="legal-text-headline">2. Contact</h5>
            <p className="legal-text-paragraph">
              Please feel free to contact us with any questions or concerns regarding our policy.
            </p>
            <p className="legal-text-paragraph">
              <a href={`mailto:hello@${appName}.com`}>{`hello@${appName}.com`}</a>
            </p>
          </section>
        </section>
      </article>
      <Footer />
    </>
  );
};

AcceptableUse.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default AcceptableUse;
