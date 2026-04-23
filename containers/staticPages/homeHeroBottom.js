import Link from "next/link";
import useAppName from "../../components/hooks/useAppName";

import getPath from "../../config/url";

const signInPath = getPath("signInPath").href;
const signUpPath = getPath("signUpPath").href;

const HomeHeroBottom = () => {
  const appName = useAppName();

  return (
    <>
      <Link passHref href={signUpPath}>
        <a className="button is-large signup-cta is-dark rounded-0">
          <span>Get Started — It's Free</span>
          <i className="fa fa-chevron-right" />
        </a>
      </Link>
      <p className="login-cta">
        Already using {`${appName}`}?{" "}
        <Link passHref href={signInPath}>
          <a>Login</a>
        </Link>
      </p>
      {/* <div className="hero-section-info">
        <div className="hero-section-info-item">
          <h3>60M+</h3>
          <span>Conversations &amp; counting</span>
        </div>
        <div className="hero-section-info-item">
          <h3>$10M</h3>
          <span>In revenue generated for customers</span>
        </div>
      </div> */}
    </>
  );
};

export default HomeHeroBottom;
