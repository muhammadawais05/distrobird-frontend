import dayjs from "dayjs";
import cookie from "cookie";

import { setupSteps } from "./setupGuide";
import { COOKIE_PROPS, DELETE_COOKIE_PROPS } from "../config/cookie";

const setDocumentAuthCookies = (headers, data) => {
  if (!headers["access-token"]) return;

  if (data.memberId) document.cookie = cookie.serialize("memberId", data.memberId, COOKIE_PROPS);
  document.cookie = cookie.serialize("access-token", headers["access-token"], COOKIE_PROPS);
  document.cookie = cookie.serialize("uid", headers.uid, COOKIE_PROPS);
  document.cookie = cookie.serialize("expiry", headers.expiry, COOKIE_PROPS);
  document.cookie = cookie.serialize("client", headers.client, COOKIE_PROPS);
};

const removeDocumentAuthCookies = () => {
  document.cookie = cookie.serialize("uid", "", DELETE_COOKIE_PROPS);
  document.cookie = cookie.serialize("expiry", "", DELETE_COOKIE_PROPS);
  document.cookie = cookie.serialize("client", "", DELETE_COOKIE_PROPS);
  document.cookie = cookie.serialize("memberId", "", DELETE_COOKIE_PROPS);
  document.cookie = cookie.serialize("access-token", "", DELETE_COOKIE_PROPS);
};

const setAuthInfo = (headers, data) => {
  setDocumentAuthCookies(headers, data);
};

const landingPagePath = (organization, organizationStat) => {
  const createdAt = dayjs(organization.attributes.created_at);
  const trialEndDate = createdAt.add(organizationStat.trial_days_count, "day");

  if (
    trialEndDate.isAfter(dayjs()) ||
    Object.keys(setupSteps).find((stepKey) => !organizationStat.all_setup_steps[stepKey])
  ) {
    return "setupGuidePath";
  }
  return "inboxPath";
};

export { setAuthInfo, landingPagePath, removeDocumentAuthCookies };
