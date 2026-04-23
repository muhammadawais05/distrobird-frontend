import LicenseChanged from "../../../containers/common/notifications/generalNotifications/licenses/licenseChanged";

const wrapperClassName = "notification-card for-upgrade";

const afterLicenseChanged = () => {
  return { wrapperClassName, component: LicenseChanged };
};

export { afterLicenseChanged };
