import PropTypes from "prop-types";

import Header from "../../components/layout/static/header";
import Footer from "../../components/layout/static/footer";
import useAppName from "../../components/hooks/useAppName";
import TermsHeader from "../../components/layout/static/termsHeader";

const Terms = ({ auth, organizationStat }) => {
  const appName = useAppName();

  return (
    <>
      <Header auth={auth} organizationStat={organizationStat} />
      <TermsHeader />
      <article className="section-wrapper is-active" id="terms-of-use">
        <section className="content-wrapper">
          <section className="legal-text-block">
            <h5 className="legal-text-headline">1. Introduction</h5>
            <p className="legal-text-paragraph">
              Please read these Terms of Use ("Terms", "Terms of Use") carefully before using the https://www.
              {`${appName}`}.com website (the "Service") operated by Tentie LLC. ("us", "we", or "our"). <br />
              Your access to and use of the Service is conditioned upon your acceptance of and compliance with these
              Terms. These Terms apply to all visitors, users and others who wish to access or use the Service. <br />
              By accessing or using the Service you agree to be bound by these Terms. If you disagree with any part of
              the terms then you do not have permission to access the Service.
            </p>
          </section>
          <section className="legal-text-block">
            <h5 className="legal-text-headline">2. Accounts</h5>
            <p className="legal-text-paragraph">
              <strong>2.1</strong> When you create an account with us, you guarantee that you are above the age of 18,
              and that the information you provide us is accurate, complete, and current at all times. Inaccurate,
              incomplete, or obsolete information may result in the immediate termination of your account on the
              Service.
            </p>
            <p className="legal-text-paragraph">
              <strong>2.2</strong> You are responsible for maintaining the confidentiality of your account and password,
              including but not limited to the restriction of access to your computer and/or account. You agree to
              accept responsibility for any and all activities or actions that occur under your account and/or password,
              whether your password is with our Service or a third-party service. You must notify us immediately upon
              becoming aware of any breach of security or unauthorized use of your account.
            </p>

            <p className="legal-text-paragraph">
              <strong>2.3</strong> We reserve the right to refuse service, terminate accounts, remove or edit content in
              our sole discretion.
            </p>

            <p className="legal-text-paragraph">
              <strong>2.4</strong> You may not use as a username the name of another person or entity or that is not
              lawfully available for use, a name or trademark that is subject to any rights of another person or entity
              other than you, without appropriate authorization. You may not use as a username any name that is
              offensive, vulgar or obscene.
            </p>
          </section>
          <section className="legal-text-block">
            <h5 className="legal-text-headline">3. Links to Other Websites</h5>
            <p className="legal-text-paragraph">
              <strong>3.1</strong> Our Service may contain links to third party web sites or services that are not owned
              or controlled by Tentie LLC.
            </p>
            <p className="legal-text-paragraph">
              <strong>3.2</strong> Tentie LLC. has no control over, and assumes no responsibility for the content,
              privacy policies, or practices of any third party web sites or services. We do not warrant the offerings
              of any of these entities/individuals or their websites.
            </p>

            <p className="legal-text-paragraph">
              <strong>3.3</strong> You acknowledge and agree that Tentie LLC. shall not be responsible or liable,
              directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with use
              of or reliance on any such content, goods or services available on or through any such third party web
              sites or services.
            </p>

            <p className="legal-text-paragraph">
              <strong>3.4</strong> We strongly advise you to read the terms and conditions and privacy policies of any
              third party web sites or services that you visit.
            </p>
          </section>
          <section className="legal-text-block">
            <h5 className="legal-text-headline">4. Termination</h5>
            <p className="legal-text-paragraph">
              <strong>4.1</strong> We may terminate or suspend your account and bar access to the Service immediately,
              without prior notice or liability, under our sole discretion, for any reason whatsoever and without
              limitation, including but not limited to a breach of the Terms.
            </p>
            <p className="legal-text-paragraph">
              <strong>4.2</strong> If you wish to terminate your account, you may simply discontinue using the Service.
            </p>

            <p className="legal-text-paragraph">
              <strong>4.3</strong> All provisions of the Terms which by their nature should survive termination shall
              survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity
              and limitations of liability.
            </p>
          </section>
          <section className="legal-text-block">
            <h5 className="legal-text-headline">5. Indemnification</h5>
            <p className="legal-text-paragraph">
              You agree to defend, indemnify and hold harmless Tentie LLC. and its licensee and licensors, and their
              employees, contractors, agents, officers and directors, from and against any and all claims, damages,
              obligations, losses, liabilities, costs or debt, and expenses (including but not limited to attorney's
              fees), resulting from or arising out of a) your use and access of the Service, by you or any person using
              your account and password, or b) a breach of these Terms.
            </p>
          </section>
          <section className="legal-text-block">
            <h5 className="legal-text-headline">6. Limitation of Liability</h5>
            <p className="legal-text-paragraph">
              In no event shall Tentie LLC., nor its directors, employees, partners, agents, suppliers, or affiliates,
              be liable for any indirect, incidental, special, consequential or punitive damages, including without
              limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your
              access to or use of or inability to access or use the Service; (ii) any conduct or content of any third
              party on the Service; (iii) any content obtained from the Service; and (iv) unauthorized access, use or
              alteration of your transmissions or content, whether based on warranty, contract, tort (including
              negligence) or any other legal theory, whether or not we have been informed of the possibility of such
              damage, and even if a remedy set forth herein is found to have failed of its essential purpose.
            </p>
          </section>
          <section className="legal-text-block">
            <h5 className="legal-text-headline">7. Termination</h5>
            <p className="legal-text-paragraph">
              <strong>7.1</strong> Your use of the Service is at your sole risk. The Service is provided on an "AS IS"
              and "AS AVAILABLE" basis. The Service is provided without warranties of any kind, whether express or
              implied, including, but not limited to, implied warranties of merchantability, fitness for a particular
              purpose, non-infringement or course of performance.
            </p>
            <p className="legal-text-paragraph">
              <strong>7.2</strong> Tentie LLC. its subsidiaries, affiliates, and its licensors do not warrant that a)
              the Service will function uninterrupted, secure or available at any particular time or location; b) any
              errors or defects will be corrected; c) the Service is free of viruses or other harmful components; or d)
              the results of using the Service will meet your requirements.
            </p>
          </section>
          <section className="legal-text-block">
            <h5 className="legal-text-headline">8. Exclusions</h5>
            <p className="legal-text-paragraph">
              Some jurisdictions do not allow the exclusion of certain warranties or the exclusion or limitation of
              liability for consequential or incidental damages, so the limitations above may not apply to you.
            </p>
          </section>
          <section className="legal-text-block">
            <h5 className="legal-text-headline">9. Governing Law</h5>
            <p className="legal-text-paragraph">
              <strong>9.1</strong> These Terms shall be governed and construed in accordance with the laws of District
              Of Columbia, United States, without regard to its conflict of law provisions.
            </p>
            <p className="legal-text-paragraph">
              <strong>9.2</strong> Our failure to enforce any right or provision of these Terms will not be considered a
              waiver of those rights. If any provision of these Terms is held to be invalid or unenforceable by a court,
              the remaining provisions of these Terms will remain in effect. These Terms constitute the entire agreement
              between us regarding our Service, and supersede and replace any prior agreements we might have had between
              us regarding the Service.
            </p>
          </section>
          <section className="legal-text-block">
            <h5 className="legal-text-headline">10. Changes</h5>
            <p className="legal-text-paragraph">
              <strong>10.1</strong> We reserve the right, at our sole discretion, to modify or replace these Terms at
              any time. If a revision is material we will provide at least 30 days notice prior to any new terms taking
              effect. What constitutes a material change will be determined at our sole discretion.
            </p>
            <p className="legal-text-paragraph">
              <strong>10.2</strong> By continuing to access or use our Service after any revisions become effective, you
              agree to be bound by the revised terms. If you do not agree to the new terms, you are no longer authorized
              to use the Service.
            </p>
          </section>
          <section className="legal-text-block">
            <h5 className="legal-text-headline">11. Contact</h5>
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

Terms.propTypes = {
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Terms;
