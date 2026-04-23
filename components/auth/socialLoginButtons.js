import jwt from "jwt-decode";
import PropTypes from "prop-types";
import dynamic from "next/dynamic";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { GoogleLogin } from "@react-oauth/google";
import { useRef, useState, useCallback } from "react";

import Image from "../image";
import CREDS from "../../config/creds";
import getPath from "../../config/url";
import { url } from "../../lib/object";
import socialLogIn from "../../actions/auth/socialLogIn";
import { validateOrgEmail } from "../../lib/resourceUtil/auth";
import office365Image from "../../public/images/office-365.svg";
import googleIconImage from "../../public/images/google-icon.svg";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import onboarding2faImage from "../../public/images/onboarding-2fa.png";

const isServer = typeof window === "undefined";
const signInPath = getPath("signInPath").as;
const signUpPath = getPath("signUpPath").as;

// We have the sign in and sign up paths configured in azure
// However signInModal runs on any page, so we default to signInPath
const getMicrosoftRedirectUri = (pathname) =>
  isServer ? "" : `${url}${pathname === signUpPath ? signUpPath : signInPath}`;

const microsoftClientId = CREDS[process.env.NEXT_PUBLIC_STAGE].microsoft.credentials.client_id;

const googleClientId = CREDS[process.env.NEXT_PUBLIC_STAGE].google.credentials.client_id;

// TODo do we need this dynamic import?
const isCookieDisabled = () => (isServer ? false : !navigator.cookieEnabled);

const DynamicMicrosoftLoginComponent = dynamic(() => import("react-microsoft-login"), {
  loading: () => (
    // TODO make a grayed out version of this similar to what google looks like before client rendering
    <button type="button" disabled={isCookieDisabled()} className="onboarding-custom-btn office">
      <Image alt="office icon" className="onboarding-icon" src={office365Image} />
      <span>Sign in with Office 365</span>
    </button>
  ),
  ssr: false
});

const SocialLoginButtons = ({
  params,
  provider,
  openToastr,
  afterSignIn,
  setFormType,
  socialLogIn,
  setTfaParams,
  setOnboardingImage,
  validateSignInEmail,
  setOnboardingImgClassname
}) => {
  const router = useRouter();
  const [error, setError] = useState();
  const [mouseOver, setMouseOver] = useState(false);
  const microsoftRedirectUri = useRef(getMicrosoftRedirectUri(router.pathname));

  const onMouseEnter = useCallback(() => {
    setMouseOver(true);
  }, []);
  const onMouseLeave = useCallback(() => {
    setMouseOver(false);
  }, []);

  const signInUser = useCallback(
    (data) => {
      setError();
      socialLogIn({ ...data, ...params })
        .then((response) => {
          if (response.tfa_required) {
            setTfaParams({
              ...params,
              ...data,
              tfa_phone_number: response.phone_number
            });
            setOnboardingImage(onboarding2faImage);
            setOnboardingImgClassname("onboarding-main-illustration twofa");
            setFormType("twofactor");
          } else afterSignIn?.(response);
        })
        .catch((e) => {
          if (e?.status === 401) setError({ detail: e.data.errors[0] });
        });
    },
    [afterSignIn, params, setFormType, setOnboardingImage, setOnboardingImgClassname, setTfaParams, socialLogIn]
  );

  const onMicrosoftAuthCallBack = useCallback(
    (err, authData) => {
      sessionStorage.removeItem("msal.idtoken");

      if (err) {
        openToastr(
          generalNotification({
            resource: "signIn",
            notificationText: "Unable to sign you in with Microsoft"
          })
        );
      } else {
        const idToken = authData?.idToken?.rawIdToken;
        if (!idToken) {
          openToastr(
            generalNotification({
              resource: "signIn",
              notificationText: "Unable to sign you in with Microsoft. Please ensure popups and/or cookies are enabled"
            })
          );
          return;
        }

        const userName = authData?.account.userName;
        if (!validateOrgEmail(userName)) {
          if (validateSignInEmail && !validateSignInEmail(userName)) return;

          signInUser({
            id_token: idToken,
            provider: "microsoft",
            access_token: authData?.accessToken
          });
        } else {
          openToastr(
            generalNotification({
              resource: "signIn",
              notificationText: "Use a work email"
            })
          );
        }
      }
    },
    [openToastr, signInUser, validateSignInEmail]
  );

  const onGoogleAuthCallBack = (googleUser) => {
    const { email } = jwt(googleUser.credential);
    if (!validateOrgEmail(email)) {
      if (validateSignInEmail && !validateSignInEmail(email)) return;

      signInUser({
        provider: "google",
        id_token: googleUser.credential
      });
    } else {
      openToastr(
        generalNotification({
          resource: "signIn",
          notificationText: "Use a work email"
        })
      );
    }
  };

  // TODO test to see what types of errors are returned in here
  const onGoogleAuthCallFailure = (value) => {
    // add notification if value.details = "Cookies are not enabled in current environment.""
    openToastr(
      generalNotification({
        resource: "signIn",
        notificationText: "Unable to connect you to google"
      })
    );
  };

  return (
    <div className="onboarding-signup-btn-container">
      {error && <p className="error-toast">{error.detail}</p>}
      {(provider === "all" || provider === "google") && (
        <a
          className={`onboarding-custom-btn google ${provider === "google" ? "button is-dark" : ""}`}
          style={{ width: `${mouseOver ? "52px" : "100%"}` }}
        >
          <Image alt="" className="onboarding-icon" src={googleIconImage} />
          <span style={{ opacity: `${mouseOver ? "0" : "1"}` }}>Sign in with Google</span>
          <div
            style={{
              opacity: "0",
              zIndex: "10",
              width: "100%",
              height: "100%",
              position: "absolute"
            }}
          >
            <GoogleLogin
              style={{ display: "hidden" }}
              onSuccess={onGoogleAuthCallBack}
              onError={onGoogleAuthCallFailure}
            />
          </div>
        </a>
      )}

      {(provider === "all" || provider === "microsoft") && (
        <div
          onMouseLeave={onMouseLeave}
          onMouseEnter={onMouseEnter}
          className={`onboarding-custom-btn office ${provider === "microsoft" ? "button is-dark" : ""}`}
          style={{ width: `${mouseOver ? "100%" : "52px"}` }}
        >
          <DynamicMicrosoftLoginComponent
            buttonTheme="light"
            prompt="select_account"
            clientId={microsoftClientId}
            forceRedirectStrategy={false}
            authCallback={onMicrosoftAuthCallBack}
            redirectUri={microsoftRedirectUri.current}
          >
            <>
              <Image alt="" className="onboarding-icon" src={office365Image} />
              <span>Sign in with Office 365</span>
            </>
          </DynamicMicrosoftLoginComponent>
        </div>
      )}
    </div>
  );
};

SocialLoginButtons.defaultProps = {
  params: {},
  provider: "all",
  afterSignIn: undefined,
  validateSignInEmail: undefined
};

SocialLoginButtons.propTypes = {
  provider: PropTypes.string,
  afterSignIn: PropTypes.func,
  validateSignInEmail: PropTypes.func,
  params: PropTypes.instanceOf(Object),
  openToastr: PropTypes.func.isRequired,
  setFormType: PropTypes.func.isRequired,
  socialLogIn: PropTypes.func.isRequired,
  setTfaParams: PropTypes.func.isRequired,
  setOnboardingImage: PropTypes.func.isRequired,
  setOnboardingImgClassname: PropTypes.func.isRequired
};

export default connect(null, { socialLogIn, openToastr })(SocialLoginButtons);
