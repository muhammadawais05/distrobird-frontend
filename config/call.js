const MAIN_OUTCOME_TYPES = {
  interested: { value: "interested", label: "Interested" },
  unreachable: { value: "unreachable", label: "Not Reached" },
  uninterested: { value: "uninterested", label: "Not Interested" }
};

const OUTCOME_TYPES = Object.values(MAIN_OUTCOME_TYPES);
const INBOUND_CALL_SOUND_URL = "/sounds/Distrobird_Ringtone_Final_01.wav";

export { OUTCOME_TYPES, MAIN_OUTCOME_TYPES, INBOUND_CALL_SOUND_URL };
