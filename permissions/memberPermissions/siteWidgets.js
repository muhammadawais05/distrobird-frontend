export const canCreateSiteWidgets = ({ memberPermissionsGraph }) => memberPermissionsGraph?.create_site_widgets;

export const canDeleteSiteWidgets = ({ memberPermissionsGraph }) => memberPermissionsGraph?.delete_site_widgets;

export const canReadSiteWidgets = ({ memberPermissionsGraph }) => memberPermissionsGraph?.read_site_widgets;

export const canEditSiteWidgets = ({ memberPermissionsGraph }) => memberPermissionsGraph?.edit_site_widgets;

export const canAssignOrUnassignSiteWidgets = ({ member, record, memberPermissionsGraph }) => {
  if (memberPermissionsGraph?.assign_or_unassign_site_widgets_from_any_assignable) return true;
  if (!record) return false;

  if (
    record.type === "team" &&
    !record.attributes.default &&
    member.attributes.team_ids_hash[record.id] &&
    memberPermissionsGraph?.assign_or_unassign_site_widgets_from_own_teams
  ) {
    return true;
  }

  return (
    member.id === record.id &&
    record.type === "member" &&
    memberPermissionsGraph?.assign_or_unassign_site_widgets_from_self
  );
};

export const canEnableCallWidget = ({ memberSubscriptionsGraph }) => memberSubscriptionsGraph?.call_widget_allowed;
