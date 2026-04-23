export const canReadPeople = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_people;

export const canCreatePeople = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.add_people;

export const canEditPeople = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.edit_people;

export const canEnrichPeople = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.enrich_people;

export const canAddOrRemovePeopleFromGroup = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.add_or_remove_people_from_group;
