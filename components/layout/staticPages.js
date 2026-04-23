import Head from "next/head";
import PropTypes from "prop-types";
import { connect } from "react-redux";

import LogoutOverlay from "../../containers/common/logoutOverlay";
import ToastrBoxContainer from "../../containers/common/toastr/toastrBoxContainer";

import "bulma/css/bulma.min.css";
import "bulma-divider/dist/css/bulma-divider.min.css";

import mainStaticStyles from "../css/main-static";
import pageLayoutsStyles from "../css/page-layouts";
import cookieNoticeStyles from "../css/cookieNotice";

const StaticPagesLayout = ({ title, description, children, showToastrBox }) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta key="description" name="description" content={description} />
      </Head>
      <style jsx>{mainStaticStyles}</style>
      <style jsx>{pageLayoutsStyles}</style>
      <style jsx>{cookieNoticeStyles}</style>
      {children}
      <LogoutOverlay />
      {showToastrBox && <ToastrBoxContainer />}
    </>
  );
};

StaticPagesLayout.defaultProps = {
  title: "",
  description: ""
};

StaticPagesLayout.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  children: PropTypes.node.isRequired,
  showToastrBox: PropTypes.bool.isRequired
};

const mapStateToProps = ({ toastrBox }) => ({
  showToastrBox: toastrBox.open
});

export default connect(mapStateToProps)(StaticPagesLayout);
