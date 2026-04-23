import PropTypes from "prop-types";
import Link from "next/link";

import getPath from "../../../config/url";

const signUpPath = getPath("signUpPath").href;
export default function SignupCta({ body, header, buttonText, backgroundColor }) {
  return (
    <section className="sign-up-cta-section section-wrapper">
      <section className={`content-wrapper ${backgroundColor}`}>
        <section className="cta-desc">
          <h6 className="cta-desc-heading">{header}</h6>
          <p className="cta-desc-text">{body}</p>
        </section>
        <section className="cta-btn-wrapper">
          <Link passHref href={signUpPath}>
            <a className="button is-white is-large cta-btn">
              <span>{buttonText}</span>
              <i className="fa fa-chevron-right" />
            </a>
          </Link>
          <p className="cta-info">No credit card required • cancel anytime</p>
        </section>
      </section>
    </section>
  );
}

// TODO: send body and header text into component
SignupCta.defaultProps = {
  backgroundColor: "",
  buttonText: "Get started for Free",
  header: "Get started immediately",
  body: "Create a free account. No demos or calls with our sales team required. Upgrade only if you have to"
};

SignupCta.propTypes = {
  body: PropTypes.string,
  header: PropTypes.string,
  buttonText: PropTypes.string,
  backgroundColor: PropTypes.string
};
