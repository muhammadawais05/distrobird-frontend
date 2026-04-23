import { appName } from "./object";

import inCallImage from "../public/images/in-call.svg";
import installerImage from "../public/images/installer.svg";
import importSetImage from "../public/images/import-set.svg";
import createSetImage from "../public/images/create-set.svg";
import invitationImage from "../public/images/invitation.svg";

const setupSteps = {
  invited_3_members: {
    guide: "",
    icon: invitationImage,
    desc: "Invite 3 (or more) teammates to collaborate on your shared inbox",
    steps: [
      {
        queries: {},
        path: "teamsPath",
        title: "Setup a team",
        buttonText: "Create a team",
        desc: "Set up a sales, support or customer success team"
      },
      {
        queries: {},
        isMemberStep: true,
        path: "showMemberPath",
        buttonText: "Connect an inbox",
        title: "Connect a shared inbox to the Team",
        desc: "Manage group inboxes like sales@, onboarding@, or accounts@ in one place."
      },
      {
        queries: {},
        desc: "",
        path: "teamsPath",
        guide: "How to guide",
        buttonText: "Send invites",
        title: "Invite members to the team & assign roles"
      }
    ]
  },
  uploaded_contacts: {
    guide: "",
    icon: importSetImage,
    desc: `Import your prospects or customers into ${appName}`,
    steps: [
      {
        queries: {},
        path: "peoplePath",
        title: "Upload CSV",
        buttonText: "Import contacts",
        desc: "Bulk upload your prospect or customer list using a CSV file"
      },
      {
        path: "",
        queries: {},
        title: "Map attributes",
        desc: "Map columns in your csv file to Distrobird contact properties"
      },
      {
        path: "",
        guide: "How to Guide",
        queries: {},
        title: "Enrich your customer data",
        desc: "Look up a contact's social and professional information by their email and, or phone number"
      }
    ]
  },
  configured_form_submission: {
    guide: "",
    icon: installerImage,
    desc: "Chat with site visitors & track form submissions",
    steps: [
      {
        queries: {},
        path: "siteWidgetIndexPath",
        title: "Install code snippet",
        buttonText: "Install Widgets",
        desc: "Embed the Distrobird code snippet on your website"
      },
      {
        path: "",
        queries: {},
        title: "Enable SMS and calls on Distrobird messenger",
        desc: "Allow site visitors to start SMS conversations or join call queues from your site"
      },
      {
        path: "",
        queries: {},
        title: "Assign messenger to a team or teammate",
        desc: "Select a team or member to handle inbound messages and/or calls from the widget"
      },
      {
        path: "",
        queries: {},
        guide: "How to guide",
        title: "Configure form submission tracking",
        desc: "Specify the forms you'd like Distrobird to track, enrich each submission and map them to contact groups for sequences"
      }
    ]
  },
  run_sequence: {
    guide: "",
    icon: createSetImage,
    desc: "Create your first sequence or automation",
    steps: [
      {
        queries: {},
        path: "peoplePath",
        buttonText: "Create group",
        title: "Create a group or segment (campaign audience)",
        desc: "Use groups or segments to add prospects into sequences or standalone email, SMS or call campaigns"
      },
      {
        queries: {},
        path: "automationsPath",
        buttonText: "Start a campaign",
        title: "Set up your sequence with the specified group or segment",
        desc: "Create a sequence (multi-step campaign) and select teammates to handle contact responses"
      },
      {
        path: "",
        queries: {},
        guide: "How to guide",
        title: "Add email, SMS or call steps to your sequence",
        desc: "Use rules to determine when a contact should either exit the sequence, or be moved to the next step"
      }
    ]
  },
  setup_inbound_call: {
    guide: "",
    icon: inCallImage,
    desc: "Set up your inbound call center",
    steps: [
      {
        queries: {},
        path: "teamsPath",
        buttonText: "Create team",
        title: "Create a team for inbound calls",
        desc: "Create or select a team to handle inbound calls from prospects or customers"
      },
      {
        path: "",
        queries: {},
        title: "Set up office hours",
        desc: "Use office hours to set the days and times when your team can accept inbound calls"
      },
      {
        path: "numbersPath",
        queries: {},
        buttonText: "Buy numbers",
        title: "Add phone numbers to team",
        desc: "Buy toll-free or local phone numbers in over 100 countries and assign it to your inbound team"
      },
      {
        path: "",
        queries: {},
        guide: "How to guide",
        title: "Configure call settings during and outside office hours",
        desc: "Set up an IVR, team voicemail, call handling & routing, etc during and outside office hours"
      }
    ]
  }
};

export { setupSteps };
