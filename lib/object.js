import qs from "qs";
import S from "string";
import get from "lodash/get";
import Router from "next/router";
import Parser from "html-react-parser";
import mapValues from "lodash/mapValues";
import normalize from "json-api-normalizer";

import CREDS from "../config/creds";
import { getModelName } from "../config/modelMap";
// import LogoLgImage from "../public/images/logo-lg.svg";
import { updateOtherReplay } from "../reducers/replay/replayReducer";
import onboardingLogoImage from "../public/images/onboarding-logo.svg";

// const defaultLogo = LogoLgImage;
const defaultLogo = onboardingLogoImage;
const defaultOrigins = CREDS[process.env.NEXT_PUBLIC_STAGE].origins;

// TODO: consider replacing this with lodash?
const humanize = (string) => S(string).humanize().s;
const camelize = (string) => S(string).camelize().s;
const titleize = (string) => S(string).titleCase().s;
const capitalize = (string) => S(string).capitalize().s;

const doNothing = () => {};

const truncate = (str, len) => (str.length > len ? `${str.slice(0, len)}...` : str);

function stripValueObject(values) {
  return mapValues(values, (value) =>
    Array.isArray(value) ? value.map((option) => option.value) : get(value, "value", value)
  );
}

function isPresent(val) {
  if (Array.isArray(val)) return val.length > 0;
  if (typeof val === "boolean" || val === null || val === undefined) return val;
  if (val instanceof Object) return Object.keys(val).length > 0;
  return String(val).trim().length > 0;
}

function assignablesToSelectOptions(data) {
  return Object.keys(data).map((type) => ({
    label: type,
    options: data[type].map((obj) => ({
      id: obj.id,
      label: obj.name,
      color_code: obj.color_code,
      numbers_count: obj.numbers_count,
      value: `${obj.data_type}-${obj.id}`,
      picture: obj.profile_picture_thumbnail
    }))
  }));
}

const integrationAssignablesToSelectOptions = (data) => {
  if (!data?.person_upload_assignable) return undefined;

  const assignables = [];
  Object.values(data.person_upload_assignable).forEach((item) => {
    const key = getModelName(item.attributes.assignable_type);
    const assignable = data[key]?.[item.attributes.assignable_id];
    if (assignable) {
      assignables.push({
        id: item.id,
        assignable_id: assignable.id,
        label: assignable.attributes.name,
        value: `${item.attributes.assignable_type}-${assignable.id}`
      });
    }
  });

  return assignables;
};

const assignablesToTagOptions = (data) => {
  if (!data?.person_assignable) return [];

  const assignables = [];
  Object.values(data.person_assignable).forEach((item) => {
    const key = getModelName(item.attributes.assignable_type);
    const assignable = data[key]?.[item.attributes.assignable_id];
    if (assignable) {
      assignables.push({
        id: item.id,
        assignable_id: assignable.id,
        name: assignable.attributes.name,
        type: item.attributes.assignable_type
      });
    }
  });

  return assignables;
};

function sourceablesToSelectOptions(data) {
  return Object.keys(data).map((type) => ({
    label: type,
    options: data[type].map((obj) => ({
      source_type: obj.data_type,
      value: `${obj.data_type}-${obj.id}`,
      label: `${obj.friendly_name || obj.name} - ${obj.assignable_name}`
    }))
  }));
}

const getPolymorphicType = (str, pluralize = true) => `${str.split("::").pop().toLowerCase()}${pluralize ? "s" : ""}`;

function normalizeData(response) {
  const normalizedData = normalize(response.data, { camelizeKeys: false });
  normalizedData.meta = response.data.meta;
  return normalizedData;
}

function squish(string) {
  return string.replace(/\s+/g, " ").trim();
}

function formatBytes(bytes, decimals = 2) {
  if (bytes === 0) return "0 bytes";
  if (bytes === 1) return "1 byte";
  const c = 1024;
  const sizes = ["bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const f = Math.floor(Math.log(bytes) / Math.log(c));
  return `${parseFloat((bytes / Math.pow(c, f)).toFixed(decimals))}${sizes[f]}`;
}

const phoneNumberIsInvalid = (id) => {
  const elem = document.getElementById(id);
  return elem && elem.value.length && elem.getAttribute("valid") === "false";
};

const phoneNumberIsValid = (id) => {
  const elem = document.getElementById(id);
  return elem && elem.value.length && elem.getAttribute("valid") === "true";
};

const emailRegex = /\S+@\S+\.\S+/;
const emailValidator = (email) => {
  return emailRegex.test(email);
};

// TODO update this urlRegex
const urlRegex = /^(?:http(s)?:\/\/)?([\w.-]+(?:\.[\w\.-]+)+[\w\-\._~:/?#[\]@!\$&'\(\)\*\+,;=.]+$|localhost:\d+)/;
const urlValidator = (value) => urlRegex.test(value);

const url =
  typeof window !== "undefined" &&
  `${window.location.protocol}//${window.location.hostname}${window.location.port ? `:${window.location.port}` : ""}`;

// NOTE this is only missing the protocol
const nakedUrl =
  typeof window !== "undefined" &&
  `${window.location.hostname}${window.location.port ? `:${window.location.port}` : ""}`;

const appName = CREDS.tenantName[nakedUrl] || "App";

const clickableUrl = (websiteUrl) => {
  if (!websiteUrl) return undefined;

  if (typeof window === "undefined" || /^http/.test(websiteUrl)) {
    return websiteUrl;
  }

  return `${window.location.protocol}//${websiteUrl}`;
};

function stringToNames(fullname) {
  let fName = "";
  let lName = "";
  if (fullname?.trim()?.length) [fName, lName = ""] = fullname.trim().split(" ", 2);
  return { firstName: fName, lastName: lName };
}

const cardImageLabel = (brand) => brand.split(" ")[0].toLowerCase();

const parse422Errors = (error, updateState, collection = {}) => {
  if (error?.status === 422 && error.data?.errors) {
    const errors = {};
    let source;
    let field;
    error.data.errors.forEach((data) => {
      source = data.source.pointer.split("/")[3];
      field = collection[source] ? collection[source] : humanize(source);
      if (errors[source] !== undefined) {
        errors[source] = `${errors[source]}. ${field} ${data.detail}.`;
      } else {
        errors[source] = `${field} ${data.detail}`;
      }
    });
    return errors;
  }
  if (error?.status === 422) updateState(error.data);
  return undefined;
};

const dispatchOtherReplay = (replayFunction, params = undefined) => {
  window.DISTROBIRD_REDUX_STORE.dispatch(
    updateOtherReplay({
      params,
      replayFunction
    })
  );
};

const alphabeticalSort = (a, b) => a.localeCompare(b);
const urlOptions = { arrayFormat: "brackets", sort: alphabeticalSort };
const stringifyUrlAndParams = (urlLink, params) => {
  if (!urlLink) return undefined;
  if (!Object.keys(params).length) return urlLink;

  return `${urlLink}?${qs.stringify(params, urlOptions)}`;
};

const formatFloat = (number) => {
  const float = parseFloat(number);
  const amount = Math.floor(float);
  return float > amount ? float : amount;
};

const isEnterKeyEvent = (evt) =>
  (evt.key !== undefined && evt.key === "Enter") || (evt.keyCode !== undefined && evt.keyCode === 13);

const generateLogoUrl = () => {
  let logoUrl = defaultLogo;
  if (url && !defaultOrigins.includes(url)) {
    logoUrl = url.replace(/[^\w+]/g, "-");
    logoUrl = `${CREDS.aws_assets_url}/partner-logos/${logoUrl}.png`;
  }
  return logoUrl;
};

const getErrorTab = (errors, tabFields) => {
  for (let [idx, tab] of tabFields.entries()) {
    for (let field of tab) {
      if (errors?.[field]) return idx;
    }
  }
  return tabFields.length - 1;
};

const groupArrayByIndex = (arr) => {
  const result = [];
  let count = 0;
  while (count < arr.length) {
    result.push(arr.slice(count, count + 6));
    count += 6;
  }
  return result;
};

const addNbspToTip = (tip) => Parser(squish(tip).replace(/ /g, "&nbsp;"));

// TODO: consider switching to getPlainText but change froala config
const removeHtmlTags = (str) => (isPresent(str) ? str.toString().replace(/(<([^>]+)>)/gi, "") : undefined);

// NOTE: you must sanitize html sent into this method or risk xss
const getPlainText = (html) => {
  if (!isPresent(html)) return "";

  const div = document.createElement("div");
  div.style.fontSize = "0px";
  div.contentEditable = "true";
  div.innerHTML = html;
  document.body.appendChild(div);
  const text = div.innerText;
  document.body.removeChild(div);
  return text;
};

const routeToFragment = (href, fragments, as = undefined) => {
  const arr = (as || Router.asPath).split("#");
  if (arr.length > 1) arr.pop();
  Router.replace(href, `${arr.join("#")}#${qs.stringify(fragments)}`, {
    shallow: true
  });
};

const omitObjectKey = (obj, keys) => {
  const keysToRemove = Array.isArray(keys) ? keys : [keys];
  if (!keysToRemove.length) return keysToRemove;

  return Object.keys(obj).reduce((result, key) => {
    if (keysToRemove.indexOf(key) < 0) result[key] = obj[key];
    return result;
  }, {});
};

const combineResourceObjects = (data, newData) => {
  const res = { ...data };
  Object.keys(newData).forEach((key) => {
    res[key] = { ...(data[key] || {}), ...newData[key] };
    res[key].attributes = {
      ...(data[key] ? data[key].attributes : {}),
      ...newData[key].attributes
    };
  });
  return res;
};

const getTableWrapperHeight = (rowsCount) => {
  if (rowsCount <= 1) return "18rem";
  if (rowsCount === 2) return "21rem";
  return "28rem";
};

// Ensure id has the right type. Usually an int
const removeIdsFromObjArray = (ids, key, object) => ({
  ...object,
  attributes: {
    ...object.attributes,
    [key]: object.attributes[key].filter((__id__) => !ids.includes(__id__))
  }
});

// Ensure id has the right type. Usually an int
const addIdToObjArray = (id, key, object, valIfPresent = undefined) => {
  if ((object.attributes[key] || []).includes(id)) return valIfPresent !== undefined ? valIfPresent : object;

  return {
    ...object,
    attributes: {
      ...object.attributes,
      [key]: [...(object.attributes[key] || []), id]
    }
  };
};

// TODO test browser compatibility
// NOTE: this works when data is to be saved to disk..
// Doesn't work with remote url as browser requires same-origin to download
const downloadDataToFile = (data, name, opts = {}) => {
  console.log("asdasdasdsadas", data);
  const url = window.URL.createObjectURL(new Blob([data], opts));
  console.log(url, new Blob([data]));
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", name);
  document.body.appendChild(link);
  link.click();
  link.parentNode.removeChild(link);
  window.URL.revokeObjectURL(url);
};

const getFragmentsFromPath = (path) => {
  const ary = path.split("#");
  return qs.parse(ary[ary.length - 1]);
};

const logToConsole = (...params) => console.log(...params);

const getAudios = () => {
  navigator.getUserMedia = navigator.getUserMedia || navigator.mozGetUserMedia || navigator.webkitGetUserMedia;

  const audioInput = [];
  const audioOutput = [];

  if (navigator.mediaDevices) {
    navigator.getUserMedia(
      { audio: true },
      (stream) => {},
      () => {}
    ); // enable browser access to use mic
    navigator.mediaDevices.enumerateDevices().then((sources) => {
      sources.forEach(function (oDevice) {
        const data = {
          device: oDevice,
          label: oDevice.label,
          value: oDevice.deviceId
        };
        switch (oDevice.kind) {
          case "audioinput":
            audioInput.push(data);
            break;
          case "audiooutput":
            audioOutput.push(data);
            break;
        }
      });
    });
  }

  return { audioInput, audioOutput };
};

// NOTE: use a 1 based index
const alphabetCounter = (index) => {
  let quotient = "";
  let remainder = index;

  if (index > 26) {
    remainder = index % 26;
    quotient = Math.floor(index / 26);
    if (remainder === 0) {
      quotient -= 1;
      remainder = 26;
    }
  }

  const str = remainder === 1 ? "A" : String.fromCharCode("A".charCodeAt(0) + (remainder - 1));
  return `${str}${quotient}`;
};

const getRoleClass = (stat) => {
  const rolesClass = { ready: "blue", offline: "gray", online: "green" };
  if (rolesClass[stat.toLowerCase()]) return rolesClass[stat.toLowerCase()];

  return "orange";
};

// TODO move this out of here
const perPage = 10;
const tabsHeight = 75;
const alertHeight = 82;
const statsHeight = 125;
const headerHeight = 89; // includes 16px for margin
const crumbsHeight = 50;
const tableRowHeight = 50;
const filterBaseHeight = 70;

export {
  url,
  squish,
  appName,
  perPage,
  nakedUrl,
  humanize,
  camelize,
  titleize,
  truncate,
  getAudios,
  isPresent,
  doNothing,
  capitalize,
  tabsHeight,
  statsHeight,
  getErrorTab,
  formatBytes,
  formatFloat,
  alertHeight,
  getRoleClass,
  headerHeight,
  crumbsHeight,
  getPlainText,
  logToConsole,
  clickableUrl,
  addNbspToTip,
  urlValidator,
  omitObjectKey,
  stringToNames,
  normalizeData,
  tableRowHeight,
  defaultOrigins,
  removeHtmlTags,
  cardImageLabel,
  parse422Errors,
  emailValidator,
  alphabetCounter,
  addIdToObjArray,
  generateLogoUrl,
  isEnterKeyEvent,
  routeToFragment,
  filterBaseHeight,
  stripValueObject,
  groupArrayByIndex,
  phoneNumberIsValid,
  downloadDataToFile,
  getPolymorphicType,
  dispatchOtherReplay,
  getFragmentsFromPath,
  removeIdsFromObjArray,
  phoneNumberIsInvalid,
  stringifyUrlAndParams,
  getTableWrapperHeight,
  combineResourceObjects,
  assignablesToTagOptions,
  assignablesToSelectOptions,
  sourceablesToSelectOptions,
  integrationAssignablesToSelectOptions
};
