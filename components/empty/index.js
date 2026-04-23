import PropTypes from "prop-types";

import Image from "../image";
import { appName } from "../../lib/object";
import EmptystatesStyle from "../css/empty-states";
import dncEmptyImage from "../../public/images/dnc-empty.png";
import roleEmptyImage from "../../public/images/role-empty.png";
import itemsEmptyImage from "../../public/images/items-empty.png";
import callsEmptyImage from "../../public/images/calls-empty.png";
import teamsEmptyImage from "../../public/images/teams-empty.png";
import inboxEmptyImage from "../../public/images/inbox-empty.png";
import siteVEmptyImage from "../../public/images/site-v-empty.png";
import peopleEmptyImage from "../../public/images/people-empty.png";
import groupsEmptyImage from "../../public/images/groups-empty.png";
import numbersEmptyImage from "../../public/images/numbers-empty.png";
import chargesEmptyImage from "../../public/images/charges-empty.png";
import refundsEmptyImage from "../../public/images/refunds-empty.svg";
import widgetsEmptyImage from "../../public/images/widgets-empty.svg";
import preAuthEmptyImage from "../../public/images/pre-auth-empty.png";
import invoicesEmptyImage from "../../public/images/invoices-empty.png";
import workflowEmptyImage from "../../public/images/workflow-empty.png";
import templatesEmptyImage from "../../public/images/templates-empty.png";
import campaignsEmptyImage from "../../public/images/campaigns-empty.png";
import pendingIvEmptyImage from "../../public/images/pending-iv-empty.png";
import dispositionEmptyImage from "../../public/images/disposition-empty.png";
import callReportsEmptyImage from "../../public/images/call-reports-empty.png";
import paymentFormsEmptyImage from "../../public/images/payment-forms-empty.png";
import crayonListIsEmptyImage from "../../public/images/crayon-list-is-empty.png";
import subscriptionsEmptyImage from "../../public/images/subscriptions-empty.svg";
import importHistoryEmptyImage from "../../public/images/import-history-empty.png";

// TODO: Cleanup empty state data
const EMPTY_STATE_DATA = {
  item: {
    image: itemsEmptyImage,
    firstButtonLabel: "Create Item",
    label: `Add a product or service, and charge customers directly in ${appName}.`
  },
  call: {
    image: callsEmptyImage,
    firstButtonLabel: "Organization call settings",
    label: "View all inbound and outbound call history across your organization "
  },
  "merge-variable": {
    image: itemsEmptyImage,
    label: "Customize your outbound email or SMS with merge variables.",
    subtext: "E.g. age, company size, etc. No more manual personalization"
  },
  sequence: {
    image: campaignsEmptyImage,
    firstButtonLabel: "Create a sequence",
    label: "	Automate your outreach with multi-channel sequences or create one-time email, SMS or call campaigns"
  },
  people: {
    image: peopleEmptyImage,
    label: "Manage contacts from your csv imports and email address book here"
  },
  group: {
    image: groupsEmptyImage,
    label: "Your group is empty"
  },
  segment: {
    image: groupsEmptyImage,
    label: "Your segment is empty"
  },
  "call-purpose": {
    image: dispositionEmptyImage,
    label: "Use call purpose tags to track the reason for all inbound or outbound calls"
  },
  number: {
    image: numbersEmptyImage,
    label: "No phone number assigned",
    firstButtonLabel: "Buy a phone number"
  },
  invoice: {
    image: invoicesEmptyImage,
    firstButtonLabel: "Send an invoice",
    subtext: "Get paid in less than 2 minutes",
    label: "Create and send invoices via Email or SMS"
  },
  "billing-invoice": {
    label: "No invoices yet",
    image: invoicesEmptyImage
  },
  license: {
    image: invoicesEmptyImage,
    firstButtonLabel: "Buy licenses",
    label: "No license for this product"
  },
  "team-member": {
    image: teamsEmptyImage,
    firstButtonLabel: "Send invitations",
    label: "Invite your teammates and start collaborating on multi-channel messages and campaigns"
  },
  team: {
    image: teamsEmptyImage,
    firstButtonLabel: "Add a team",
    label: "Create teams, assign phone numbers, email inboxes and campaigns to each team"
  },
  "invite-member": {
    image: pendingIvEmptyImage,
    firstButtonLabel: "Invite member",
    label: "There are no pending invitations"
  },
  task: {
    image: crayonListIsEmptyImage,
    firstButtonLabel: "Create Task",
    label: "All clear! You have no tasks"
  },
  charge: {
    image: chargesEmptyImage,
    firstButtonLabel: "Charge customer",
    label: "Charge customers for your product or service"
  },
  "dnc-list": {
    image: dncEmptyImage,
    firstButtonLabel: "Add to DNC",
    label: "Stay compliant by using the DNC list to automatically remove contacts from your SMS or call campaigns"
  },
  domains: {
    image: dncEmptyImage,
    firstButtonLabel: "Block domain",
    label: "Stay compliant by using the DNC list to automatically remove contacts from your SMS or call campaigns"
  },
  "block-list": {
    image: dncEmptyImage,
    firstButtonLabel: "Add to Block list",
    label: "Stay compliant by using the DNC list to automatically remove contacts from your SMS or call campaigns"
  },
  "pre-authorized": {
    image: preAuthEmptyImage,
    label: "​​Your pre-authorized charges will appear here"
  },
  refund: {
    image: refundsEmptyImage,
    label: "Your refunds will appear here"
  },
  subscription: {
    image: subscriptionsEmptyImage,
    label: "Create and subscribe customers to recurring payment plans"
  },
  "payment-form": {
    image: paymentFormsEmptyImage,
    firstButtonLabel: "Create payment form",
    label: "Add a payment form to your website in 2 minutes "
  },
  template: {
    image: templatesEmptyImage,
    firstButtonLabel: "Add a template",
    secondButtonLabel: "Create Folder",
    subtext: "Organize them in folders for easy use",
    label: "Create email templates, SMS templates or call scripts"
  },
  "template-folder": {
    image: templatesEmptyImage,
    label: "Your folder is empty",
    firstButtonLabel: "Add a template"
  },
  workflow: {
    image: campaignsEmptyImage,
    label: "Automate your outreach with workflows" // TODO wrong label
  },
  "workflow-audience": {
    image: workflowEmptyImage,
    label: "Your workflow is empty!"
  },
  "daily-call-stat": {
    label: "No data to show",
    image: callReportsEmptyImage
  },
  "active-calls": {
    label: "No active calls",
    image: callReportsEmptyImage
  },
  "active-calls-by-team": {
    label: "No active calls",
    image: callReportsEmptyImage
  },
  "form-submission": {
    image: siteVEmptyImage,
    label: "View and manage all form submissions here "
  },
  "widget-submission": {
    label: "Track form submissions across your website, and create automations based on your form attributes"
  },
  "site-visit": {
    image: siteVEmptyImage,
    label: "View every website visitor here. Even after they go offline"
  },
  "live-visit": {
    image: siteVEmptyImage,
    label: "Live visitors on your website will appear here"
  },
  inbox: {
    image: inboxEmptyImage,
    label: "No Conversation",
    firstButtonLabel: "Compose message"
  },
  "call-disposition": {
    image: dispositionEmptyImage,
    label: "Disposition codes allows you track the outcome of each call across your organization with a simple tag"
  },
  "import-history": {
    image: importHistoryEmptyImage,
    label: "Your past csv imports and import errors will appear here"
  },
  "number-group": {
    image: numbersEmptyImage,
    firstButtonLabel: "Create number group",
    label: "Group phone numbers by country, state or area codes",
    subtext: "Assign each group to a team, individual or campaign"
  },
  tag: {
    image: crayonListIsEmptyImage,
    label: "Use tags to organize contacts and/or messages"
  },
  widget: {
    image: widgetsEmptyImage,
    firstButtonLabel: "Install widget",
    label: `Chat with site visitors and track form submissions across your website in ${appName}`
  },
  role: {
    image: roleEmptyImage,
    label: `Create multiple roles and manage the features each role can access in ${appName}.`
  },
  "billing-events": {
    image: roleEmptyImage,
    label: "No billing events yet"
  },
  requests: {
    image: roleEmptyImage,
    label: "No license requests yet"
  }
};

const EmptyComponent = ({ type, callBack, secondCallBack }) => {
  const data = EMPTY_STATE_DATA[type];
  return (
    <>
      {data ? (
        <section className="illustration-wrapper">
          {data.image && (
            <Image width={401} alt="empty state image" src={data.image} className="empty-state-illustration" />
          )}
          <h3 className="empty-state-header">{data.label}</h3>
          <p className="empty-state-subtext">{data.subtext}</p>
          <div className="empty-state-button-wrapper">
            {!!data.firstButtonLabel && callBack && (
              <button type="button" onClick={callBack} className="button is-link">
                {data.firstButtonLabel}
              </button>
            )}
            {!!data.secondButtonLabel && secondCallBack && (
              <button type="button" onClick={secondCallBack} className="button is-outlined">
                {data.secondButtonLabel}
              </button>
            )}
          </div>
        </section>
      ) : (
        ""
      )}
      <style jsx>{EmptystatesStyle}</style>
    </>
  );
};

EmptyComponent.defaultProps = {
  callBack: undefined,
  secondCallBack: undefined
};

EmptyComponent.propTypes = {
  callBack: PropTypes.func,
  secondCallBack: PropTypes.func,
  type: PropTypes.string.isRequired
};

export default EmptyComponent;
