import Head from "next/head";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef } from "react";

import Theme from "./theme";
import { generateLogoUrl } from "../../lib/object";
import ToastrBoxContainer from "../../containers/common/toastr/toastrBoxContainer";

import "bulma/css/bulma.min.css";
import "bulma-divider/dist/css/bulma-divider.min.css";

import mainStyles from "../css/main";
import loaderStyles from "../css/loader";
import relayModals from "../css/relay-modals";
import relayTables from "../css/relay-tables";
import onboardingStyles from "../css/onboarding";
import relayFormsStyles from "../css/relay-forms";
import cookieNoticeStyles from "../css/cookieNotice";

const OnboardingLayout = ({ title, children, description, showToastrBox, extraWrapperClasses }) => {
  const logoUrl = useRef(generateLogoUrl());

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta key="description" name="description" content={description} />
      </Head>
      <Theme />
      <style jsx>{mainStyles}</style>
      <style jsx>{cookieNoticeStyles}</style>
      <style jsx>{relayFormsStyles}</style>
      <style jsx>{onboardingStyles}</style>
      <style jsx>{loaderStyles}</style>
      <style jsx>{relayModals}</style>
      <style jsx>{relayTables}</style>
      <main className={`onboarding-wrapper ${extraWrapperClasses}`}>
        {children(logoUrl.current)}
        {showToastrBox && <ToastrBoxContainer />}
      </main>
    </>
  );
};

OnboardingLayout.defaultProps = {
  title: "",
  description: "",
  extraWrapperClasses: ""
};

OnboardingLayout.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  children: PropTypes.func.isRequired,
  extraWrapperClasses: PropTypes.string,
  showToastrBox: PropTypes.bool.isRequired
};

const mapStateToProps = (state) => {
  const { toastrBox } = state;
  return {
    showToastrBox: toastrBox.open
  };
};

export default connect(mapStateToProps)(OnboardingLayout);
