import Image from "../../components/image";
import callSettingsOnAcwImage from "../../public/images/call-settings-on-acw.png";
import callSettingsOnCallImage from "../../public/images/call-settings-on-call.png";
import callSettingsOnAcwUrgentImage from "../../public/images/call-settings-on-acw-urgent.png";

export const parseResponse = (data) => {
  if (!data) return;

  const draft = {
    role: null,
    numbers: {},
    member: null,
    numberGroups: {},
    callSettings: {},
    officeHours: null,
    emailSettings: null
  };

  if (data.role) {
    draft.role = Object.values(data.role)[0];
  }

  if (data.number) {
    Object.values(data.number).forEach((number) => {
      draft.numbers[number.id] = number;
    });
  }

  if (data.number_group) {
    Object.values(data.number_group).forEach((value) => {
      draft.numberGroups[value.id] = value;
    });
  }

  if (data.member) {
    draft.member = Object.values(data.member)[0];
  }

  if (data.office_hour) {
    draft.officeHours = Object.values(data.office_hour);
  }

  if (data.email_setting) {
    draft.emailSettings = Object.values(data.email_setting)[0];
  }

  if (data.call_setting) {
    Object.values(data.call_setting).forEach((callSetting) => {
      draft.callSettings[callSetting.id] = callSetting;
    });
  }

  return draft;
};

export const getUserAvatar = (auth, activeStatus) => {
  const status = Object.values(activeStatus.status)[0];
  const picture = auth.user.attributes.profile_picture_thumbnail;
  const memberStatus = Object.values(activeStatus.member_status)[0];
  return (
    <div className="sidebar-avatar-wrapper">
      {picture ? (
        <Image src={picture} alt="user avatar" className="user-avatar" />
      ) : (
        <div className="user-avatar avatar-placeholder" style={{ backgroundColor: auth.user.attributes.color_code }}>
          {auth.user.attributes.name.charAt(0).toUpperCase()}
        </div>
      )}

      <span className="indicator" style={{ backgroundColor: status.attributes.color_code }} />

      {memberStatus.attributes.call_status === "in_call" && (
        <span className="call-status-icon">
          <Image src={callSettingsOnCallImage} width="20" alt="" />
        </span>
      )}
      {memberStatus.attributes.call_status === "in_acw" && (
        <span className="call-status-icon">
          <Image src={callSettingsOnAcwImage} width="20" alt="" />
        </span>
      )}
      {memberStatus.attributes.call_status === "in_extended_acw" && (
        <span className="call-status-icon">
          <Image src={callSettingsOnAcwUrgentImage} width="20" alt="" />
        </span>
      )}
    </div>
  );
};
