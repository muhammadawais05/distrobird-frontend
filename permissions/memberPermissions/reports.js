export const canViewCallReports = ({ memberPermissionsGraph }) =>
  memberPermissionsGraph?.read_call_reports;
