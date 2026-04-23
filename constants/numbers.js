// TODO fill this out with telnyx info
const NUMBER_COUNTRIES = [
  { value: "CA", label: "Canada (+1)" },
  { value: "FR", label: "France (+33)" },
  { value: "US", label: "United States (+1)" }
];

const NANPA_COUNTRIES = ["US", "CA"];

const INITIAL_COUNTRY = {
  country_code: { value: "US", label: "United States (+1)" }
};

const NUMBER_TYPES = [
  { value: "local", label: "Local" },
  { value: "toll-free", label: "Toll-Free" }
];

const NUMBER_FEATURES = [
  { value: "sms", label: "SMS" },
  { value: "voice", label: "Voice" },
  { value: "mms", label: "MMS" }
];

export { NUMBER_TYPES, NANPA_COUNTRIES, INITIAL_COUNTRY, NUMBER_FEATURES, NUMBER_COUNTRIES };
