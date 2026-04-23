import Router from "next/router";

import getPath from "../../../config/url";
import {
  // CREATE_PEOPLE,
  READ_CAMPAIGNS,
  CREATE_CAMPAIGNS,
  READ_SITE_WIDGETS,
  CREATE_SITE_WIDGETS
} from "../../../config/ability/constants";
import { orgVocab } from "../../resourceUtil/organization";
import { checkMemberCan } from "../../../containers/common/can/member";

const createSiteWidget = ({ auth }) => {
  Router.push(
    `${
      getPath("siteWidgetIndexPath", {
        organization_id: auth.organization.attributes.slug
      }).as
    }#add-site-widget=true`
  );
};

const trackFormSubmissions = ({ auth }) => {
  Router.push(
    getPath("siteWidgetIndexPath", {
      organization_id: auth.organization.attributes.slug
    }).as
  );
};

// const openImportModal = ({ auth }) => {
//   const { href, as } = getPath("peoplePath", {
//     vocabulary: orgVocab(auth).contacts.toLowerCase(),
//     organization_id: auth.organization.attributes.slug
//   });
//   Router.replace(href, `${as}#bulkImport=true`, {
//     shallow: true
//   });
// };

const viewDataUploads = ({ auth }) => {
  Router.push(
    getPath("dataUploadsPath", {
      organization_id: auth.organization.attributes.slug
    }).as
  );
};

const createCallCampaigns = ({ auth }) => {
  Router.push(
    `${
      getPath("automationsPath", {
        organization_id: auth.organization.attributes.slug
      }).as
    }`
  );
};

const createSmsCampaigns = ({ auth }) => {
  Router.push(
    `${
      getPath("automationsPath", {
        organization_id: auth.organization.attributes.slug
      }).as
    }`
  );
};

const afterAddPerson = ({ auth }) => {
  const postActions = {
    actions: [],
    greeting: `Good job, you now have new ${orgVocab(auth).contacts.toLowerCase()}`
  };
  // if (checkMemberCan({ auth, actions: [CREATE_PEOPLE] })) {
  //   postActions.actions.push({
  //     onClick: openImportModal,
  //     label: `Bulk import ${orgVocab(auth).contacts.toLowerCase()}`
  //   });
  // }
  if (checkMemberCan({ auth, actions: [READ_SITE_WIDGETS, CREATE_SITE_WIDGETS] })) {
    postActions.actions.push({
      onClick: createSiteWidget,
      label: "Chat with site visitors"
    });
  }
  if (checkMemberCan({ auth, actions: [READ_SITE_WIDGETS] })) {
    postActions.actions.push({
      onClick: trackFormSubmissions,
      label: "Track form submissions"
    });
  }
  return postActions;
};

const afterImportPeople = ({ auth }) => {
  const postActions = {
    actions: [],
    greeting: `We're importing your ${orgVocab(
      auth
    ).contacts.toLowerCase()}! It should be available on your dashboard in
    a few minutes.`
  };
  postActions.actions.push({
    onClick: viewDataUploads,
    label: "View import status"
  });
  if (checkMemberCan({ auth, actions: [READ_CAMPAIGNS, CREATE_CAMPAIGNS] })) {
    postActions.actions.push({
      onClick: createCallCampaigns,
      label: "Create a call campaign"
    });
    postActions.actions.push({
      onClick: createSmsCampaigns,
      label: "Create a sma campaign"
    });
  }
  if (checkMemberCan({ auth, actions: [READ_SITE_WIDGETS, CREATE_SITE_WIDGETS] })) {
    postActions.actions.push({
      onClick: createSiteWidget,
      label: "Chat with site visitors"
    });
  }
  if (checkMemberCan({ auth, actions: [READ_SITE_WIDGETS] })) {
    postActions.actions.push({
      onClick: trackFormSubmissions,
      label: "Track form submissions"
    });
  }
  return postActions;
};

export { afterAddPerson, afterImportPeople };
