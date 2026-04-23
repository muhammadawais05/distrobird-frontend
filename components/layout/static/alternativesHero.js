import Link from "next/link";
import PropTypes from "prop-types";

import getPath from "../../../config/url";
import useAppName from "../../hooks/useAppName";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;

const AlternativeHero = ({ name, body }) => {
  const appName = useAppName();

  return (
    <article className="hero-section for-alternative is-centered section-wrapper">
      <section className="content-wrapper">
        <section className="hero-section-text">
          <p className="tagline">{`${appName} vs ${name}`}</p>
          <h4 className="headline">Looking for an alternative to {name}?</h4>
          <h6 className="subheading">{body}</h6>

          <Link passHref href={signUpPath}>
            <a className="button is-rounded is-black is-large signup-cta">
              <span>Get Started — It’s Free</span>
              <i className="fas fa-chevron-right" />
            </a>
          </Link>

          <p className="login-cta">
            Already using {`${appName}`}?{" "}
            <Link passHref href={signInPath}>
              <a>Login</a>
            </Link>
          </p>
        </section>
        <section className="hero-section-media"></section>
      </section>
    </article>
  );
};

AlternativeHero.propTypes = {
  name: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired
};
export default AlternativeHero;
