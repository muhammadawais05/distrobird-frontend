import { PureAbility, AbilityBuilder } from "@casl/ability";

import { CREATE_TEAMS } from "./constants";
import { canCreateTeams } from "../../permissions/subscriptionPermissions/teams";

class OrganizationSubscriber {
  constructor(organization, organizationStat, record) {
    this.record = record;
    this.organization = organization;
    this.organizationStat = organizationStat;
    this.organizationIntegrationsGraph =
      organization?.attributes?.integrations_graph;
    this.organizationSubscriptionsGraph =
      organization?.attributes?.subscriptions_graph;
  }
}

const { can, build } = new AbilityBuilder(PureAbility);
const lambdaMatcher = (matchConditions) => matchConditions;

can(CREATE_TEAMS, "OrganizationSubscriber", canCreateTeams);

const organizationAbility = build({ conditionsMatcher: lambdaMatcher });

export { organizationAbility, OrganizationSubscriber };
