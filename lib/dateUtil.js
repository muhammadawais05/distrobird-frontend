import dayjs from "dayjs";
import calendar from "dayjs/plugin/calendar";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";

dayjs.extend(calendar);
dayjs.extend(isSameOrAfter);

// const calendarStrings = (lowerCase = false) => ({
//   lastWeek: "MMMM DD, YYYY",
//   nextWeek: "MMMM DD, YYYY",
//   sameElse: "MMMM DD, YYYY",
//   sameDay: `[${lowerCase ? "today" : "Today"}]`,
//   nextDay: `[${lowerCase ? "tomorrow" : "Tomorrow"}]`,
//   lastDay: `[${lowerCase ? "yesterday" : "Yesterday"}]`
// });

export const secondsToDaysAndHours = (seconds) => {
  const days = Math.floor(seconds / 86400);
  let hours = seconds % 86400;
  if (hours) hours = Math.round(hours / 3600);
  return { days, hours };
};

export const secondsToHours = (seconds) => {
  return seconds / 3600;
};

// export const formatTableDate = (dateString, lowerCase = false) =>
//   dayjs(dateString).calendar(null, calendarStrings(lowerCase));

export const formatTableDate = (dateString) => dayjs(dateString).format("MMMM DD, YYYY");
export const formatTableDateWithSlashes = (dateString) => dayjs(dateString).format("MM/DD/YYYY");

export const formatTableTime = (dateString) => dayjs(dateString).format("h:mm A");

export const formatTableDateTime = (dateString, format) => dayjs(dateString).format(format);

export const formatMilliSecondTime = (ms) => {
  let result = "";
  let minutes = Math.floor(ms / 60000);
  let seconds = ((ms % 60000) / 1000).toFixed(0);
  seconds = seconds < 10 ? `0${seconds}` : seconds;
  if (minutes >= 60) {
    result += `${Math.floor(minutes / 60)}h`;
    minutes = minutes % 60;
  }
  result += `${minutes}m`;
  result += `${seconds}s`;
  return result;
};

export const formatTableDuration = (durationInSeconds) => {
  if (durationInSeconds <= 60) return `${durationInSeconds}s`;

  if (durationInSeconds <= 3600) {
    const mins = Math.floor(durationInSeconds / 60);
    const seconds = durationInSeconds % 60;
    return `${mins}m${seconds}s`;
  }

  const hrs = Math.floor(durationInSeconds / 3600);
  const rem = durationInSeconds % 3600;
  const mins = rem <= 60 ? 0 : Math.floor(rem / 60);
  const seconds = rem % 60;
  return `${hrs}h${mins}m${seconds}s`;
};

export const getFullDate = (date) => {
  // format: July 22, 2019
  let result = "-- -- ----";
  if (date) {
    const formattedDate = dayjs(new Date(date));
    result = formattedDate.format("MMMM Do YYYY");
  }
  return result;
};

export const getTime = (date) => {
  // format:  2:00PM
  let result = "-- --";
  if (date) {
    const formattedDate = dayjs(new Date(date));
    result = formattedDate.format("h:mm A");
  }
  return result;
};

export const toUnix = (str) => parseInt(Date.parse(str) / 1000, 10);

export const withinOfficeHoursTime = (todayOfficeHours, startDate) => {
  // when start time false within any of the office hours time block
  const format = "HH:mm";
  return todayOfficeHours.some((item) => {
    const from = new Date();
    const to = new Date();
    const start = new Date();
    const fromSplit = item.from.split(":");
    const toSplit = item.to.split(":");
    from.setHours(parseInt(fromSplit[0], 10));
    from.setMinutes(parseInt(fromSplit[1], 10));
    from.setSeconds(0);
    to.setHours(parseInt(toSplit[0], 10));
    to.setMinutes(parseInt(toSplit[1], 10));
    to.setSeconds(0);
    start.setHours(startDate.getHours());
    start.setMinutes(startDate.getMinutes());
    start.setSeconds(0);
    const beginAt = dayjs(from, format);
    const endAt = dayjs(to, format);
    const startTime = dayjs(start, format);
    return startTime.isSameOrAfter(beginAt) && startTime.isBefore(endAt);
  });
};
