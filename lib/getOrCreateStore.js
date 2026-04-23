import axios from "axios";
import cookie from "cookie";

import initializeStore from "../store";
import { baseUrl } from "../config/url";
import { SIGN_IN_MODAL } from "../constants/auth";
import errorIndex from "./notifications/errors/index";
import { updateGetReplay, updateOtherReplay } from "../reducers/replay/replayReducer";

const isServer = typeof window === "undefined";
const DISTROBIRD_REDUX_STORE = "DISTROBIRD_REDUX_STORE";

// ensure we clear the 'other' replay store so 401d get requests
// don't replay the 'other' request. only one 'other' req can exist
const clearOtherReplay = (response) => {
  if (response.config.method !== "get") {
    const { dispatch } = window[DISTROBIRD_REDUX_STORE];
    dispatch(updateOtherReplay({}));
  }
};

// multiple get requests could issue 401 errors
// so track all of them for replay
const setGetReplay = (response) => {
  if (response.config.method === "get") {
    const { dispatch } = window[DISTROBIRD_REDUX_STORE];
    const swrKey = response.config.url.replace(response.config.baseURL, "");
    dispatch(updateGetReplay({ [swrKey]: undefined }));
  }
};

const handleRequest = (request) => {
  const headers = { "token-type": "Bearer" };
  const data = cookie.parse(document.cookie);

  if (data.uid) headers.uid = data.uid;
  if (data.expiry) headers.expiry = data.expiry;
  if (data.client) headers.client = data.client;
  if (data.memberId) headers["member-id"] = data.memberId;
  if (data["access-token"]) headers["access-token"] = data["access-token"];
  request.headers = headers;
  return request;
};

const handleResponse = (response) => {
  clearOtherReplay(response);
  return response;
};

const handleResponseError = (error) => {
  const { response } = error;
  if (response.status === 401) {
    setGetReplay(response);
    const { dispatch } = window[DISTROBIRD_REDUX_STORE];
    dispatch({ type: SIGN_IN_MODAL, payload: { openModal: true } });
  } else {
    clearOtherReplay(response);
    errorIndex(response);
  }
  throw error;
};

export default function getOrCreateStore() {
  // Always make a new store if server, otherwise state is shared between requests
  // https://jibin.tech/preserve-prerendering-in-nextjs-when-using-redux/
  if (isServer) return initializeStore();

  // Create store if unavailable on the client and set it on the window object
  if (!window[DISTROBIRD_REDUX_STORE]) {
    const axiosClientConfig = {
      baseURL: baseUrl(),
      withCredentials: true,
      headers: { "X-Requested-With": "XMLHttpRequest" }
    };

    const axiosInstance = axios.create(axiosClientConfig);

    axiosInstance.interceptors.request.use((request) => handleRequest(request));

    axiosInstance.interceptors.response.use(
      (response) => handleResponse(response),
      (error) => handleResponseError(error)
    );

    window[DISTROBIRD_REDUX_STORE] = initializeStore(axiosInstance);
  }
  return window[DISTROBIRD_REDUX_STORE];
}
