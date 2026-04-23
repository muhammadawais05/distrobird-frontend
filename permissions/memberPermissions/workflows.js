export const canViewWorkflows = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_workflows;

export const canEditWorkflows = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.edit_workflows;

export const canDeleteWorkflows = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.delete_workflows;

export const canCreateWorkflows = ({
  permissionType,
  organizationStat,
  memberPermissionsGraph,
  memberSubscriptionsGraph
}) => {
  if (permissionType !== "role") {
    if (!memberSubscriptionsGraph?.max_num_of_worklfows) return false;

    if (memberSubscriptionsGraph?.max_num_of_worklfows === "unlimited")
      return true;

    return (
      organizationStat.non_campaign_rules_count <
      parseInt(memberSubscriptionsGraph?.max_num_of_worklfows, 10)
    );
  }

  return memberPermissionsGraph?.create_workflows;
};
