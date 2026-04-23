import Router from "next/router";

import getPath from "../../../config/url";
import { doNothing } from "../../object";

const viewCampaignStats = ({ auth }) => {
  Router.push(
    getPath("campaignsStatsPath", {
      organization_id: auth.organization.attributes.slug
    }).as
  );
};

const afterCreateCampaign = () => {
  const postActions = {
    actions: [
      {
        onClick: viewCampaignStats,
        label: "Add group to a campaign"
      },
      {
        onClick: doNothing,
        label: "Run A/B testing"
      },
      {
        onClick: doNothing,
        label: "Enable auto tagging"
      }
    ],
    greeting: "Welldone, you have created a new campaign"
  };
  return postActions;
};

export { afterCreateCampaign };
