// todo move this into form?
const NGP_VAN_HEADERS = {
  ngp_van_campaign_attributes: {
    Campaign: "",
    CanVassRequestFileID: "",
    VanID: "",
    Phone: "",
    PhoneDialingPrefix: "",
    PhoneCountryCode: "",
    State: "",
    Address: "",
    FirstName: "",
    LastName: "",
    StreetAddress: "",
    City: "",
    StateOrProvince: "",
    ZipOrPostal: "",
    Email: "",
    OptInPhone: "",
    OptInPhoneDialingPrefix: "",
    OptInPhoneCountryCode: "",
    OptInStatus: "",
    OptInPhoneType: ""
  },
  ngp_van_voter_attributes: {
    Voter: "",
    CanVassRequestFileID: "",
    VanID: "",
    Phone: "",
    PhoneDialingPrefix: "",
    PhoneCountryCode: "",
    State: "",
    Address: "",
    FirstName: "",
    LastName: "",
    StreetAddress: "",
    City: "",
    StateOrProvince: "",
    ZipOrPostal: "",
    Email: "",
    OptInPhone: "",
    OptInPhoneDialingPrefix: "",
    OptInPhoneCountryCode: "",
    OptInStatus: "",
    OptInPhoneType: ""
  }
};

const NGP_VAN_TYPES = [
  { value: "ngp_van_voter_attributes", label: "My Voter", data_tab: 1 },
  { value: "ngp_van_campaign_attributes", label: "My Campaign", data_tab: 2 }
];

export { NGP_VAN_HEADERS, NGP_VAN_TYPES };
