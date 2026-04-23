import Link from "next/link";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

import getPath from "../../config/url";
import Image from "../../components/image";
import ajaxLoaderImage from "../../public/images/ajax-loader.gif";
import logoWithTextImage from "../../public/images/logo-with-text.svg";
import unsubscribeImage from "../../public/images/unsubscribe-img.jpg";
import unsubscribeInteraction from "../../actions/campaignInteractions/unsubscribe";

const homePath = getPath("homePath").href;
const signUpPath = getPath("signUpPath").href;

// TODO do we need to handle tenancy here?
// TODO Tenants likely need to create a page like this -- add to notes?

const Unsubscribe = ({ unsubscribeInteraction }) => {
  const router = useRouter();
  const [unsubscribing, setUnsubscribing] = useState(true);

  const {
    query: { uid }
  } = router;

  useEffect(() => {
    if (uid && unsubscribing) {
      unsubscribeInteraction(uid).then(() => {
        setUnsubscribing(false);
      });
    }
  }, [uid, unsubscribing, unsubscribeInteraction]);

  return (
    <body>
      <section className="subscribe-page">
        <div className="subscribe-container">
          <div className="subscribe-content">
            <Link passHref href={homePath}>
              <a className="subscribe-logo-container">
                <Image src={logoWithTextImage} alt="logo" />
              </a>
            </Link>

            <div className="subscribe-text-content">
              {unsubscribing ? (
                <>
                  <Image alt="loader" className="page-loader" src={ajaxLoaderImage} />
                  <h1 className="subscribe-text-title subscribe-text-title-smaller">Please wait!</h1>

                  <p className="subscribe-text-paragraph subscribe-text-paragraph-faded">
                    You are being unsubscribed from our list
                  </p>
                  <br />
                </>
              ) : (
                <>
                  <Image alt="unsubscribed" className="illustration" src={unsubscribeImage} />
                  <h1 className="subscribe-text-title">Thank you!</h1>

                  <p className="subscribe-text-paragraph">
                    You’ve been successfully removed from this suscriber list. You will no longer hear from us.
                  </p>
                  <br />
                  <Link passHref href={homePath}>
                    <a className="button is-outlined">Done</a>
                  </Link>
                </>
              )}
            </div>

            <div className="subscribe-footer">
              <div className="social-links-wrapper">
                <Link href={signUpPath} passHref>
                  <a className="subscribe-footer-link">Get a free shared inbox for your team</a>
                </Link>
              </div>
            </div>
          </div>
          <div className="subscribe-illustration-wrapper">
            <Image src={unsubscribeImage} alt="unsubscribed" />
          </div>
        </div>
      </section>
    </body>
  );
};

Unsubscribe.propTypes = {
  unsubscribeInteraction: PropTypes.func.isRequired
};

export default connect(null, { unsubscribeInteraction })(Unsubscribe);
