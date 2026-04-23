import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

import getPath from "../config/url";
import { logToConsole } from "./object";
import updateCallData from "../actions/calls/updateCallData";
import updateTelnyxData from "../actions/telnyxClient/updateTelnyxData";

dayjs.extend(utc);

const telnyxClient = typeof window !== "undefined" ? require("@telnyx/webrtc") : null;

const DISTROBIRD_REDUX_STORE = "DISTROBIRD_REDUX_STORE";

const getTelnyxClient = () => window[DISTROBIRD_REDUX_STORE].getState().telnyxClient.client;

export function clearTelnyx() {
  const client = getTelnyxClient();
  const telnyxCall = window[DISTROBIRD_REDUX_STORE].getState().call.currentCallData?.telnyxCall;
  telnyxCall?.hangup();
  if (client) {
    client.disconnect();
    client.off("telnyx.ready");
    client.off("telnyx.error");
    client.off("telnyx.notification");
  }
}

const telnyxTokenHasExpired = () => {
  const now = dayjs(new Date());
  const tokenExpIn = window[DISTROBIRD_REDUX_STORE].getState().telnyxClient.expiresIn;

  return !tokenExpIn || now.isAfter(dayjs(new Date(tokenExpIn)));
};

const setTelnyxClient = (token) => {
  const { TelnyxRTC } = telnyxClient;
  const client = new TelnyxRTC({ login_token: token });
  client.on("telnyx.ready", () => {
    window[DISTROBIRD_REDUX_STORE].dispatch(updateTelnyxData({ client, fetching: false }));
    logToConsole("TELNYX_CLIENT", client);
  });
  client.on("telnyx.error", (error) => {
    window[DISTROBIRD_REDUX_STORE].dispatch(updateTelnyxData({ fetching: false }));
    logToConsole("TELNYX_CLIENT_ERROR", error);
  });
  client.on("telnyx.notification", ({ type, call }) => {
    if (type === "callUpdate") {
      logToConsole(call.state);
      const { currentCallData } = window[DISTROBIRD_REDUX_STORE].getState().call;
      window[DISTROBIRD_REDUX_STORE].dispatch(
        updateCallData({
          currentCallData: { ...(currentCallData || {}), telnyxCall: call }
        })
      );
    }
  });
  client.connect();
};

export default function createTelnyxClient(memberId, organizationId, generateTelnyxJwt) {
  if (!telnyxClient || window[DISTROBIRD_REDUX_STORE].getState().telnyxClient.fetching) return;

  if (memberId && organizationId && !getTelnyxClient()) {
    if (telnyxTokenHasExpired()) {
      window[DISTROBIRD_REDUX_STORE].dispatch(updateTelnyxData({ fetching: true }));
      const url = getPath("generateTelnyxJwtPath", {
        member_id: memberId,
        organization_id: organizationId
      }).as;
      generateTelnyxJwt(url)
        .then((token) => {
          logToConsole("TELNYX_TOKEN_KEY", token);
          window[DISTROBIRD_REDUX_STORE].dispatch(
            updateTelnyxData({
              token,
              expiresIn: token ? dayjs.utc().add(1, "day").format("YYYY,MM-DD HH:mm:ss") : undefined
            })
          );
          if (token) setTelnyxClient(token);
        })
        .catch((error) => {
          window[DISTROBIRD_REDUX_STORE].dispatch(updateTelnyxData({ fetching: false }));
          logToConsole(error);
        });
    } else {
      window[DISTROBIRD_REDUX_STORE].dispatch(updateTelnyxData({ fetching: true }));
      setTelnyxClient(window[DISTROBIRD_REDUX_STORE].getState().telnyxClient.token);
    }
  }
}
