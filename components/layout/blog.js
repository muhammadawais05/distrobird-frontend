import Head from "next/head";
import PropTypes from "prop-types";
import { connect } from "react-redux";

import { appName } from "../../lib/object";
import loaderStyles from "../css/blog/loader";
import importsStyles from "../css/blog/imports";
import styleStyles from "../css/blog/thirdParty/style";
import notificationsStyles from "../css/notifications";
import cookieNoticeStyles from "../css/blog/cookieNotice";
import widgetsStyles from "../css/blog/thirdParty/widgets";
import fontelloStyles from "../css/blog/thirdParty/fontello";
import responsiveStyles from "../css/blog/thirdParty/responsive";
import colorDefaultStyles from "../css/blog/thirdParty/color-default";

import ToastrBoxContainer from "../../containers/common/toastr/toastrBoxContainer";

const BlogLayout = ({ title, description, children, showToastrBox }) => (
  <>
    <Head>
      <title>{title}</title>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta key="description" name="description" content={description} />
      <link
        rel="stylesheet"
        crossOrigin="anonymous"
        href="https://stackpath.bootstrapcdn.com/bootstrap/4.3.1/css/bootstrap.min.css"
        integrity="sha384-ggOyR0iXCbMQv3Xipma34MD+dH/1fQ784/j6cY/iJTQUOhcWr7x9JvoRxT2MZw1T"
      />
    </Head>
    <style jsx>{cookieNoticeStyles}</style>
    <style jsx>{importsStyles}</style>
    <style jsx>{loaderStyles}</style>
    <style jsx>{styleStyles}</style>
    <style jsx>{notificationsStyles}</style>
    <style jsx>{widgetsStyles}</style>
    <style jsx>{colorDefaultStyles}</style>
    <style jsx>{responsiveStyles}</style>
    <style jsx>{fontelloStyles}</style>
    <style
      id="theia-sticky-sidebar-stylesheet-TSS"
      dangerouslySetInnerHTML={{
        __html: `.theiaStickySidebar:after { content: ""; display: table; clear: both; }`
      }}
    />

    {children}
    {showToastrBox && <ToastrBoxContainer />}
    <script src="/scripts/blog/jquery.js" />
    <script src="/scripts/blog/bootstrap.js" />
    <script src="/scripts/blog/jquery-scrolltofixed.js" />
    <script src="/scripts/blog/theia-sticky-sidebar.js" />
    <script src="/scripts/blog/scripts.js" />
    <script src="/scripts/blog/header.js" />
  </>
);

BlogLayout.defaultProps = {
  title: `Blog - ${appName}`,
  description: ""
};

BlogLayout.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  children: PropTypes.node.isRequired,
  showToastrBox: PropTypes.bool.isRequired
};

const mapStateToProps = (state) => {
  const { toastrBox } = state;
  return {
    showToastrBox: toastrBox.open
  };
};

export default connect(mapStateToProps)(BlogLayout);
