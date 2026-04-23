export const canCreateTeams = ({
  organizationStat,
  organizationSubscriptionsGraph
}) => {
  if (!organizationSubscriptionsGraph?.team_inbox?.max_num_of_teams)
    return false;

  if (
    organizationSubscriptionsGraph?.team_inbox?.max_num_of_teams === "unlimited"
  )
    return true;

  // return (
  //   organizationStat.teams_count <
  //   parseInt(subscriptions_graph.team_inbox.max_num_of_teams)
  // );
  return true;
};
