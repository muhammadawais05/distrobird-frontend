import Head from "next/head";
import PropTypes from "prop-types";

import Stripe from "./stripe";

import "bulma/css/bulma.min.css";
import "bulma-divider/dist/css/bulma-divider.min.css";

import cookieNoticeStyles from "../css/cookieNotice";

const Payment = ({ children, title, online }) => {
  return (
    <>
      <Head>
        <meta key="charSet" charSet="utf-8" />
        <title>{title}</title>
        <meta key="description" name="description" content="Accept payments" />
        <meta key="viewport" name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <style jsx>{cookieNoticeStyles}</style>
      <Stripe online={online}>{children}</Stripe>
    </>
  );
};

Payment.defaultProps = {
  title: ""
};

Payment.propTypes = {
  title: PropTypes.string,
  online: PropTypes.bool.isRequired,
  children: PropTypes.node.isRequired
};

export default Payment;
