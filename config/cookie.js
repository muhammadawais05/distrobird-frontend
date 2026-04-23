const date = new Date(); // TODO should we be doing this this way
date.setTime(date.getTime() + 30 * 24 * 60 * 60 * 1000);

const acceptExpiry = new Date();
acceptExpiry.setMonth(acceptExpiry.getMonth() + 1);

export const COOKIE_PROPS = {
  path: "/",
  secure: true,
  expires: date,
  sameSite: "strict"
};

export const DELETE_COOKIE_PROPS = {
  path: "/",
  expires: new Date(0)
};

export const ACCEPT_COOKIE_PROPS = {
  path: "/",
  secure: true,
  sameSite: "strict",
  expires: acceptExpiry
};
