import Image from "../components/image";
import Main from "../components/css/main";
import Onboarding from "../components/css/onboarding";
import RelayForms from "../components/css/relay-forms";
import error404Image from "../public/images/error-404.png";
import CookieNoticeStyles from "../components/css/cookieNotice";
import onboardingLogoImage from "../public/images/onboarding-logo.svg";

const RenderErrorView = () => {
  return (
    <>
      <main className="onboarding-wrapper">
        <div className="onboarding-content-flexed">
          <div className="onboarding-content-left">
            <Image src={onboardingLogoImage} className="onboarding-logo" alt="logo" width={60} />
            <div className="onboarding-main-illustration">
              <Image src={error404Image} className="onboarding-main-illustration inverted" alt="" />
            </div>
          </div>
          <div className="onboarding-content-right">
            <div className="onboarding-content-wrapper">
              <div className="onboarding-content-form-card err">
                <h3>Oops! The page you’re looking for cannot be found</h3>
                <p className="onboarding-foot-text">How about you check the url you entered and try again</p>
                <div className="onboarding-form-divider">
                  <span>or</span>
                </div>
                <div className="level">
                  <div className="level-item">
                    <button type="button" className="button is-fullwidth is-rounded is-dark">
                      Return to inbox
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style jsx>{Main}</style>
      <style jsx>{RelayForms}</style>
      <style jsx>{Onboarding}</style>
      <style jsx>{CookieNoticeStyles}</style>
    </>
  );
};

export default RenderErrorView;
