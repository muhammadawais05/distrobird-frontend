import { clearPubNub } from "./pubnub";
import { clearTelnyx } from "./createTelnyxClient";

const authCleanup = () => {
  localStorage.removeItem("PartnerId");
  localStorage.removeItem("PartnerToken");
  localStorage.removeItem("ResourceToken");
  sessionStorage.removeItem("InvitationId");
  sessionStorage.removeItem("RedirectInfo");
  clearPubNub(true);
  clearTelnyx();
};

export default authCleanup;
