import PropTypes from "prop-types";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { useCallback, useEffect, useState } from "react";

import CREDS from "../../config/creds";
import useIsClient from "../hooks/useIsClient";
import { logToConsole, nakedUrl } from "../../lib/object";

const Stripe = ({ online, children }) => {
  const isClient = useIsClient();

  const [stripe, setStripe] = useState(null);

  const setStripeObject = useCallback(() => {
    logToConsole("setting stripe");
    setStripe(loadStripe(CREDS[process.env.NEXT_PUBLIC_STAGE].stripe[nakedUrl].publishable_key));
  }, []);

  useEffect(() => {
    if (!isClient || stripe) return undefined;

    setStripeObject();

    // if (!online) {
    //   // TODO: change to notification
    //   alert("Unable to load billing information while offline. Retrying...");
    //   return undefined;
    // }
    // const stripeJs = document.createElement("script");
    // stripeJs.async = true;
    // stripeJs.src = "https://js.stripe.com/v3/";
    // stripeJs.addEventListener("load", setStripeObject);
    // // TODO: change to notification
    // stripeJs.onerror = () =>
    //   alert("Something went wrong with loading the billing information.. Please refresh the page.");
    // document.body.appendChild(stripeJs);
    // return () => stripeJs.removeEventListener("load", setStripeObject);
  }, [online, isClient, stripe, setStripeObject]);

  return <Elements stripe={stripe}>{children}</Elements>;
};

Stripe.propTypes = {
  online: PropTypes.bool.isRequired,
  children: PropTypes.node.isRequired
};

export default Stripe;
