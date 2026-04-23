import Head from "next/head";
import { useRef } from "react";
import { Provider } from "react-redux";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { GoogleOAuthProvider } from "@react-oauth/google";

import CREDS from "../config/creds";
import Toastr from "../containers/common/toastr";
import Online from "../components/layout/online";
import getOrCreateStore from "../lib/getOrCreateStore";
import Cookies from "../components/layout/cookieNotice";
import ErrorBoundary from "../components/errorBoundary";
import useIsClient from "../components/hooks/useIsClient";
import OngoingCall from "../containers/calls/ongoingCall";
import CallBarDropZone from "../containers/calls/ongoingCall/callBarDropZone";
import CallNotifications from "../containers/calls/inboundCalls/notifications";

import "react-loading-skeleton/dist/skeleton.css";
import "../public/styles/relay-notifications.css";

const googleClientId = CREDS[process.env.NEXT_PUBLIC_STAGE].google.credentials.client_id;

const MyApp = ({ Component, pageProps }) => {
  const isClient = useIsClient();
  const mediaRef = useRef(typeof Audio !== "undefined" ? new Audio("") : undefined);

  return (
    <ErrorBoundary>
      <Provider store={getOrCreateStore()}>
        <Head>
          <link rel="shortcut icon" type="image/x-icon" href="/images/favicon.ico" />
          <link sizes="180x180" rel="apple-touch-icon" href="/images/apple-touch-icon.png" />
          <link rel="icon" sizes="16x16" type="image/png" href="/images/favicon-16x16.png" />
          <link rel="icon" sizes="32x32" type="image/png" href="/images/favicon-32x32.png" />
          <link rel="manifest" href="/images/site.webmanifest" />
          <link
            rel="stylesheet"
            crossOrigin="anonymous"
            href="https://use.fontawesome.com/releases/v5.6.3/css/all.css"
            integrity="sha384-UHRtZLI+pbxtHCWp1t77Bi1L4ZtiqrqD80Kn4Z8NTSRyMA2Fd33n5dQ8lWUE00s/"
          />
          {/* {process.env.NEXT_PUBLIC_STAGE === "development" && (
            <script
              async
              type="text/javascript"
              id="distrobird-script"
              src="/widget-tester.js"
              data-host="localhost:3000"
              data-widget-uid="f2f2cf60-d1e0-4735-b898-8efe727de904"
            />
          )} */}

          {/* {process.env.NEXT_PUBLIC_STAGE === "staging" && (
            <script
              async
              type="text/javascript"
              id="distrobird-script"
              data-host="www.distrobird.dev"
              data-widget-uid="03f235c5-d142-4e9f-adc4-232ab0d53ddc"
              src="https://distrobird-assets.s3.amazonaws.com/analytics/distrobird_widget.js"
            />
          )} */}
        </Head>
        <Online>
          {(online) => (
            <>
              <DndProvider backend={HTML5Backend}>
                <CallBarDropZone>
                  {({ position, setPosition, resetPosition }) => (
                    <>
                      <Cookies />
                      <GoogleOAuthProvider clientId={googleClientId}>
                        <Component online={!isClient || online} {...pageProps} />
                      </GoogleOAuthProvider>
                      <OngoingCall
                        online={online}
                        position={position}
                        telnyxAudioRef={mediaRef}
                        setPosition={setPosition}
                        resetPosition={resetPosition}
                      />
                    </>
                  )}
                </CallBarDropZone>
              </DndProvider>
              <Toastr />
              <CallNotifications online={online} telnyxAudioRef={mediaRef} />
            </>
          )}
        </Online>
      </Provider>
    </ErrorBoundary>
  );
};

export default MyApp;

// https://web.dev/vitals/
// Will be called once for every metric that has to be reported.
export function reportWebVitals(metric) {
  // These metrics can be sent to any analytics service
  // console.log(metric)
}
