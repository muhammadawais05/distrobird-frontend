import cookie from "cookie";
import { useState } from "react";

import useIsClient from "../hooks/useIsClient";
import { ACCEPT_COOKIE_PROPS } from "../../config/cookie";
import AnimationWrapper from "../../containers/common/animations/animationWrapper";
import CookieNotificationWrapper from "../../containers/common/animations/cookieNotificationWrapper";

const CookieNotice = () => {
  const isClient = useIsClient();

  const [accepted, setAccepted] = useState(false);

  const isCookieEnabled = () => navigator.cookieEnabled;

  const getCookie = () => {
    const cookies = cookie.parse(document.cookie);
    return cookies.acceptedCookies;
  };

  const userHasNotAcceptedCookies = () => (isCookieEnabled() ? !getCookie() : true);

  const acceptCookies = () => {
    document.cookie = cookie.serialize("acceptedCookies", "yes", ACCEPT_COOKIE_PROPS);
    setAccepted(true);
  };

  // todo sometimes this still doesn't show styled. we need to figure out.
  // todo also seems to cause a ui shift on accept (at least in FF)
  return (
    <AnimationWrapper>
      {isClient && !isCookieEnabled() && (
        <CookieNotificationWrapper wrapperClassName="cookie-banner for-disabled">
          <h6 className="cookie-header">
            <i className="fas fa-exclamation-circle" /> Cookie Notice
          </h6>
          <p className="cookie-info">
            We noticed you have cookies disabled. Note that cookies are required to ensure Distobird works properly.
          </p>
        </CookieNotificationWrapper>
      )}
      {isClient && userHasNotAcceptedCookies() && !accepted && (
        <CookieNotificationWrapper wrapperClassName="cookie-banner">
          <h6 className="cookie-header">
            <i className="fas fa-cookie-bite" /> Cookie notice
          </h6>
          <p className="cookie-info">
            We use cookies to serve you a better browsing experience, analyse site traffic, personalise content, and
            serve targeted advertisements. For more information about this see our{" "}
            <a className="cookie-link">Cookie Policy</a>.
          </p>
          <div className="cookie-actions">
            <button type="button" onClick={acceptCookies} className="button is-rounded is-link copy-code">
              Accept cookies
            </button>
          </div>
        </CookieNotificationWrapper>
      )}
    </AnimationWrapper>
  );
};

export default CookieNotice;
