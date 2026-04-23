import { useRouter } from "next/router";

import getPath from "../../../../config/url";
import useAppName from "../../../../components/hooks/useAppName";

const Component = () => {
  const router = useRouter();
  const appName = useAppName();

  const onClick = () => router.push(getPath("signUpPath").href);

  return (
    <div className="content-widget">
      <section className="sign-up-cta-section container">
        <section className="content-wrapper bg-lightblue">
          <section className="cta-desc">
            <h6 className="cta-desc-heading">Understand what drove the initial sale</h6>
            <p className="cta-desc-text">
              Try {`${appName}`} on your own. No demos or calls with our sales team required. Early Stage company? Your
              first 5,000 emails are on us. Start with a free account.
            </p>
          </section>
          <section className="cta-btn-wrapper">
            <button type="button" onClick={onClick} className="btn btn-lrg btn-success cta-btn">
              <span>Try it now — It’s free</span>
              <i className="fa fa-chevron-right" />
            </button>
            <p className="cta-info">No credit card required • cancel anytime</p>
          </section>
        </section>
        <div className="divider" />
      </section>
    </div>
  );
};

Component.propTypes = {};

export default Component;
