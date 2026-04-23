const FORM_SUBSCRIPTION = {
  errors: true,
  invalid: true,
  submitting: true,
  hasValidationErrors: true
};

const FORM_VALUES_ONLY = {
  values: true
};

const FORM_SUBMISSION_ONLY = {
  submitting: true
};

const FORM_WITH_VALUES = {
  ...FORM_SUBSCRIPTION,
  ...FORM_VALUES_ONLY
};

const FORM_WITH_DIRT = {
  ...FORM_SUBSCRIPTION,
  dirty: true
};

const FORM_WITH_DIRTY_VALUES = {
  ...FORM_WITH_VALUES,
  dirty: true
};

const PHONE_ENRICHMENT_OPTIONS = [
  {
    name: "name",
    label: "Name"
  },
  {
    name: "profile",
    label: "Profile"
  },
  {
    name: "gender",
    label: "Gender"
  },
  {
    name: "address",
    label: "Address"
  },
  {
    name: "line_provider",
    label: "Line provider"
  },
  {
    name: "carrier",
    label: "Current carrier"
  },
  {
    name: "location",
    label: "Location"
  },
  {
    name: "linetype",
    label: "Mobile or landline"
  },
  {
    name: "Image",
    label: "Image"
  }
];

const EMAIL_ENRICHMENT_OPTIONS = [
  "Name",
  "Location",
  "Bio",
  "Website",
  "Picture (Avatar)",
  "Company name",
  "Job title",
  "company domain",
  "Facebook handle",
  "Github handle",
  "Twitter handle",
  "LinkedIn handle"
];

const DROPDOWN_STYLES = {
  control: {
    height: "100%",
    width: "100%",
    border: "none"
  }
};

const ORG_TEAM_SIZE = [
  { value: "1-10", label: "1-10" },
  { value: "11-50", label: "11-50" },
  { value: "51-250", label: "51-250" },
  { value: "251-1K", label: "251-1K" },
  { value: "1K-5K", label: "1K-5K" },
  { value: "5K-10K", label: "5K-10K" },
  { value: "10K-50K", label: "10K-50K" },
  { value: "50K-100K", label: "50K-100K" },
  { value: "100K+", label: "100K+" }
];

const HEARD_FROM = [
  { label: "Friend/Colleague", value: "Friend/Colleague" },
  { label: "Newsletter", value: "Newsletter" },
  { label: "Blog", value: "Blog" },
  { label: "Web search", value: "Web search" },
  { label: "LinkedIn", value: "LinkedIn" },
  { label: "Facebook", value: "Facebook" },
  { label: "Can't remember", value: "Can't remember" },
  { label: "Other", value: "Other" }
];

const MERGE_VARIABLES_DATA_TYPES_OBJECT = {
  // Order matters
  String: { value: "String", label: "Text" },
  Number: { value: "Number", label: "Number" },
  Boolean: { value: "Boolean", label: "True/False" },
  Date: { value: "Date", label: "Date" }
};

const MERGE_VARIABLES_DATA_TYPES = Object.values(MERGE_VARIABLES_DATA_TYPES_OBJECT);

const BOOLEAN_OPTIONS_OBJECT = {
  true: { value: "true", label: "True" },
  false: { value: "false", label: "False" }
};

const BOOLEAN_OPTIONS = Object.values(BOOLEAN_OPTIONS_OBJECT);

const MERGE_VARIABLES_TYPES = [
  { value: "people", label: "Person attribute" },
  { value: "floating", label: "Floating attribute" }
];

const REQUIRED_ATTRS = { email: "String", phone_number: "String" };

const RESERVED_ATTRS = {
  first_name: "String",
  last_name: "String"
};

const GROUP_ATTR = "group";

const ALL_RESERVED_ATTRIBUTES = { ...REQUIRED_ATTRS, ...RESERVED_ATTRS };

const INCREASE_IN_OPP_PER_REP = 30; // in percentage
const MOST_EXPENSIVE_PER_SEAT_PRICING = 99; // in dollars

const MAX_MMS_SIZE = 1000000; // TODO update this value.. ask Telnyx
const MAX_EMAIL_SIZE = 40000000; // TODO update this value.. should a bit lower than 25MB to account for say html from img tags etc
const MAX_COMMENT_FILE_SIZE = 5242880;

export {
  GROUP_ATTR,
  HEARD_FROM,
  MAX_MMS_SIZE,
  ORG_TEAM_SIZE,
  MAX_EMAIL_SIZE,
  RESERVED_ATTRS,
  REQUIRED_ATTRS,
  FORM_WITH_DIRT,
  BOOLEAN_OPTIONS,
  DROPDOWN_STYLES,
  FORM_VALUES_ONLY,
  FORM_WITH_VALUES,
  FORM_SUBSCRIPTION,
  FORM_SUBMISSION_ONLY,
  MAX_COMMENT_FILE_SIZE,
  MERGE_VARIABLES_TYPES,
  BOOLEAN_OPTIONS_OBJECT,
  FORM_WITH_DIRTY_VALUES,
  INCREASE_IN_OPP_PER_REP,
  ALL_RESERVED_ATTRIBUTES,
  EMAIL_ENRICHMENT_OPTIONS,
  PHONE_ENRICHMENT_OPTIONS,
  MERGE_VARIABLES_DATA_TYPES,
  MOST_EXPENSIVE_PER_SEAT_PRICING,
  MERGE_VARIABLES_DATA_TYPES_OBJECT
};
