import { setAuthInfo } from "../authOperations";
import * as authConstants from "../../constants/auth";
import { UPDATE_STORE_ASSIGNABLES } from "../../constants/assignables";
import { SET_ORGANIZATION_STAT } from "../../constants/organizationStat";
import { emailValidator, normalizeData, phoneNumberIsInvalid } from "../object";

const DISTROBIRD_REDUX_STORE = "DISTROBIRD_REDUX_STORE";

const dispatchToAuthStore = (data) => {
  const { member } = data.payload;
  if (member) {
    window[DISTROBIRD_REDUX_STORE].dispatch({
      type: UPDATE_STORE_ASSIGNABLES,
      payload: { members: { [member.id]: member } }
    });
  }
  window[DISTROBIRD_REDUX_STORE].dispatch(data);
};

function onSignIn(response) {
  const data = normalizeData(response);
  const payload = {
    openModal: false,
    user: Object.values(data.user)[0],
    member: data.member ? Object.values(data.member)[0] : null,
    organization: data.organization ? Object.values(data.organization)[0] : null
  };
  if (data.organization_stat) {
    const organizationStat = Object.values(data.organization_stat)[0];
    window[DISTROBIRD_REDUX_STORE].dispatch({ payload: organizationStat.attributes, type: SET_ORGANIZATION_STAT });
  }
  dispatchToAuthStore({ payload, type: authConstants.SIGNED_IN_USER });
  setAuthInfo(response.headers, payload.member ? { memberId: payload.member.id } : {});

  return payload;
}

function removeUserProfilePicture() {
  const payload = {
    user: { attributes: { profile_picture_thumbnail: undefined } }
  };
  dispatchToAuthStore({ payload, type: authConstants.MEMBER_UPDATED });
}

function removeOrganizationLogo() {
  const payload = {
    organization: { attributes: { org_logo_thumbnail: undefined } }
  };
  dispatchToAuthStore({ payload, type: authConstants.ORGANIZATION_UPDATED });
}

function onMemberUpdated(response) {
  const data = normalizeData(response);
  const payload = { member: Object.values(data.member)[0] };

  if (data.organization) payload.organization = Object.values(data.organization)[0];

  if (data.user) payload.user = Object.values(data.user)[0];

  dispatchToAuthStore({ payload, type: authConstants.MEMBER_UPDATED });
  return payload;
}

function onOrgUpdated(payload) {
  dispatchToAuthStore({ payload, type: authConstants.ORGANIZATION_UPDATED });
}

const validatePhoneNumber = (id) => (phoneNumberIsInvalid(id) ? "Please enter a valid phone number" : undefined);

const escapeRegExp = (string) => string.replace(/[.*+\-?^${}()|[\]\\]/g, "\\$&"); // $& means the whole matched string

const specialCharRegex = "-= .,:;'\"()|[]?!@#$%^+_~`{}&*/\\";

const checkPassword = (value) => {
  const minimumLength = value.length >= 8 ? "passed" : "failed";
  const isUpperCase = value.length !== 0 && /[A-Z]/.test(value) === true ? "passed" : "failed";
  const isLowerCase = value.length !== 0 && /[a-z]/.test(value) === true ? "passed" : "failed";
  const oneDigit = value.length !== 0 && /[0-9]/.test(value) === true ? "passed" : "failed";

  const specialCharacters =
    value.length !== 0 && new RegExp(`[${escapeRegExp(specialCharRegex)}]`).test(value) === true ? "passed" : "failed";

  return {
    oneDigit,
    isUpperCase,
    isLowerCase,
    minimumLength,
    specialCharacters,
    showPasswordCheck: true
  };
};

const validateConfirmationPassword = (values) => {
  const errors = {};
  if (values.password !== values.password_confirmation) {
    errors.password_confirmation = "Must match password field";
    return errors;
  }
};

const required = (value) => (value ? undefined : "This field is required");

const isFullName = (name) => {
  const namesAry = name.trim().split(" ");
  return namesAry.length > 1;
};

const passwordRegex = `^(?=.*[0-9])(?=.*[${escapeRegExp(
  specialCharRegex
)}])(?=.*[A-Z])(?=.*[a-z])([a-zA-Z0-9${escapeRegExp(specialCharRegex)}]{8,})$`;

const validatePassword = (value) => (new RegExp(passwordRegex).test(value) ? undefined : "Password is invalid");

const validateEmail = (value) => (emailValidator(value) || !value ? undefined : "Enter a valid email address");

// add to list of emails to be rejected
const domainRejectList = [
  "aol.com",
  "msn.com",
  "sky.com",
  "live.com",
  "mail.com",
  "yandex.ru",
  "ymail.com",
  "gmail.com",
  "yahoo.com",
  "live.co.uk",
  "outlook.com",
  "hotmail.com",
  "yahoo.co.uk",
  "facebook.com",
  "hotmail.co.uk",
  "rocketmail.com",
  "hotmail.fr",
  "yahoo.fr",
  "wanadoo.fr",
  "orange.fr",
  "comcast.net",
  "yahoo.com.br",
  "yahoo.co.in",
  "rediffmail.com",
  "free.fr",
  "gmx.de",
  "web.de",
  "libero.it",
  "uol.com.br",
  "bol.com.br",
  "mail.ru",
  "cox.net",
  "hotmail.it",
  "sbcglobal.net",
  "fr.fr",
  "live.fr",
  "verizon.net",
  "googlemail.com",
  "yahoo.es",
  "ig.com.br",
  "live.nl",
  "bigpond.com",
  "terra.com.br",
  "yahoo.it",
  "neuf.fr",
  "yahoo.de",
  "alice.it",
  "att.net",
  "laposte.net",
  "facebook.com",
  "bellsouth.net",
  "yahoo.in",
  "hotmail.es",
  "charter.net",
  "yahoo.ca",
  "yahoo.com.au",
  "rambler.ru",
  "hotmail.de",
  "tiscali.it",
  "shaw.ca",
  "yahoo.co.jp",
  "earthlink.net",
  "optonline.net",
  "freenet.de",
  "t-online.de",
  "aliceadsl.fr",
  "virgilio.it",
  "home.nl",
  "qq.com",
  "telenet.be",
  "me.com",
  "yahoo.com.ar",
  "tiscali.co.uk",
  "yahoo.com.mx",
  "voila.fr",
  "gmx.net",
  "planet.nl",
  "tin.it",
  "live.it",
  "ntlworld.com",
  "arcor.de",
  "yahoo.co.id",
  "frontiernet.net",
  "hetnet.nl",
  "live.com.au",
  "yahoo.com.sg",
  "zonnet.nl",
  "club-internet.fr",
  "juno.com",
  "optusnet.com.au",
  "blueyonder.co.uk",
  "bluewin.ch",
  "skynet.be",
  "sympatico.ca",
  "windstream.net",
  "mac.com",
  "centurytel.net",
  "chello.nl",
  "live.ca",
  "aim.com",
  "bigpond.net.au"
];

const checkOrgEmail = (value) => {
  if (value) return !domainRejectList.includes(value.split("@")[1]);

  return undefined;
};

const validateOrgEmail = (value) => (checkOrgEmail(value) || !value ? undefined : "Enter your work email address");

const composeValidators =
  (...validators) =>
  (value) =>
    validators.reduce((error, validator) => error || validator(value), undefined);

export {
  onSignIn,
  required,
  isFullName,
  onOrgUpdated,
  checkPassword,
  validateEmail,
  onMemberUpdated,
  validateOrgEmail,
  validatePassword,
  composeValidators,
  validatePhoneNumber,
  removeOrganizationLogo,
  removeUserProfilePicture,
  validateConfirmationPassword
};
