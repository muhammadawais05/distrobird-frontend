import { READ_TEAMS, EDIT_OFFICE_HOURS, EDIT_CALL_SETTINGS } from "../../config/ability/constants";
import { timeZones, timeZonesObject } from "../../config/timeZones";

export const parseResponse = (data, setTeam, teamId) => {
  if (!data) return undefined;

  const draft = {
    team: null,
    callSettings: {},
    officeHours: null,
    emailSettings: null
  };

  if (data.team) {
    const team = data.team[teamId];
    if (team) {
      draft.team = team;
      setTeam(team);
    }
  }

  if (data.email_setting) {
    draft.emailSettings = Object.values(data.email_setting)[0];
  }

  if (data.office_hour) {
    draft.officeHours = Object.values(data.office_hour);
  }

  if (data.call_setting) {
    Object.values(data.call_setting).forEach((call_setting) => {
      draft.callSettings[call_setting.id] = call_setting;
    });
  }

  return draft;
};

export const getInitialValues = (defaultTimezone, team) => ({
  name: team?.attributes?.name,
  numberables: team ? undefined : [],
  team_members: team ? undefined : [],
  timezone: timeZonesObject[team?.attributes.timezone] || timeZonesObject[defaultTimezone]
});

export const getTeamMembersValues = (response) => {
  return Object.keys(response?.member || {}).map((memberId) => {
    const member = response.member[memberId];
    const role = response?.role?.[member.attributes.role_id];
    const status = response?.status?.[member.attributes.current_status_id];
    return {
      saved: true,
      value: memberId,
      role: role.attributes.name,
      name: member.attributes.name,
      label: member.attributes.name,
      email: member.attributes.email,
      status: status.attributes.name,
      color_code: member.attributes.color_code,
      phone_number: member.attributes.phone_number,
      profile_picture_thumbnail: member.attributes.profile_picture_thumbnail
    };
  });
};

export const tabsObject = {
  "messaging-channel": 0,
  "call-settings": 1,
  "office-hours": 2,
  "phone-numbers": 3
};

export const VIEW_ACTIONS = [READ_TEAMS];
export const OFFICE_HOUR_ACTIONS = [EDIT_OFFICE_HOURS];
export const CALL_SETTINGS_ACTIONS = [EDIT_CALL_SETTINGS];

export const getShowPageTabs = ({
  renderOfficeHours,
  renderCallSettings,
  renderPhoneNumbers,
  renderMessagingChannel,
  renderOfficeHoursTitle,
  renderCallSettingsTitle
}) => [
  {
    tabIndex: 0,
    disabled: false,
    title: <a>Messaging channel</a>,
    panel: renderMessagingChannel()
  },
  {
    tabIndex: 1,
    panel: renderCallSettings(),
    title: renderCallSettingsTitle()
  },
  {
    tabIndex: 2,
    panel: renderOfficeHours(),
    title: renderOfficeHoursTitle()
  },
  {
    tabIndex: 3,
    disabled: false,
    title: <a>Phone numbers</a>,
    panel: renderPhoneNumbers()
  }
];
