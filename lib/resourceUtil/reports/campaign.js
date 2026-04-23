import dayjs from "dayjs";

import { formatFloat } from "../../object";
import { secondsToMinutes } from "./conferences";

const MAP_TIME_INDEX = {
  0: "12AM",
  1: "1AM",
  2: "2AM",
  3: "3AM",
  4: "4AM",
  5: "5AM",
  6: "6AM",
  7: "7AM",
  8: "8AM",
  9: "9AM",
  10: "10AM",
  11: "1AM",
  12: "12PM",
  13: "1PM",
  14: "2PM",
  15: "3PM",
  16: "4PM",
  17: "5PM",
  18: "6PM",
  19: "7PM",
  20: "8PM",
  21: "9PM",
  22: "10PM",
  23: "11PM"
};

export const MAP_DAY_OF_WEEK = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday"
};

const TWENTY_FOUR_HOURS = 24;

//NOTE voicemail_calls_percent and answered_calls_percent are calculated using total campaign calls
//sidenote: we can call an audience multple times in a campaign
export const generateCampaignStat = ({ campaign }) => {
  const { attributes } = Object.values(campaign || {})[0] || {};
  const pending_audiences_count = attributes?.audiences_count
    ? attributes.audiences_count - attributes.distinct_dailed_audiences_count
    : 0;
  const stat = {
    pending_audiences_count,
    dnc_count: attributes?.dnc_count || 0,
    audiences_count: attributes?.audiences_count || 0,
    campaign_personal_callbacks_counts:
      attributes?.campaign_personal_callbacks_counts || 0,
    dailed_audiences_count: attributes?.distinct_dailed_audiences_count || 0,
    campaign_callbacks_counts: attributes?.campaign_callbacks_counts || 0,
    campaign_exclusions_count: attributes?.campaign_exclusions_count || 0,
    average_talk_time: secondsToMinutes(attributes?.total_campaign_duration),
    dailed_audiences_percent: attributes?.audiences_count
      ? formatFloat(
          (
            (attributes.distinct_dailed_audiences_count /
              attributes.audiences_count) *
              100.0 || 0
          ).toFixed(2)
        )
      : 0,
    pending_audiences_percent: attributes?.audiences_count
      ? formatFloat(
          (
            (pending_audiences_count / attributes.audiences_count) * 100.0 || 0
          ).toFixed(2)
        )
      : 0,
    campaign_exclusions_percent: attributes?.audiences_count
      ? formatFloat(
          (
            (attributes.campaign_exclusions_count /
              attributes.audiences_count) *
              100.0 || 0
          ).toFixed(2)
        )
      : 0,
    answered_calls_percent: attributes?.total_campaign_calls
      ? formatFloat(
          (
            (attributes.answered_calls_count /
              attributes.total_campaign_calls) *
              100.0 || 0
          ).toFixed(2)
        )
      : 0,
    voicemail_calls_percent: attributes?.total_campaign_calls
      ? formatFloat(
          (
            (attributes.voicemail_calls_count /
              attributes.total_campaign_calls) *
              100.0 || 0
          ).toFixed(2) || 0
        )
      : 0,
    average_attempts_per_contact: attributes?.audiences_count
      ? formatFloat(
          (
            attributes.total_campaign_calls / attributes.audiences_count || 0
          ).toFixed(2)
        )
      : 0,
    average_attempts_per_member: attributes?.members_count
      ? formatFloat(
          (
            attributes.total_campaign_calls / attributes.members_count || 0
          ).toFixed(2)
        )
      : 0
  };
  return stat;
};

const getNextHour = (hour) => {
  return hour === 23 ? 0 : hour + 1;
};

export const generateHeapMapConfig = ({ campaign }) => {
  if (!campaign) return undefined;

  let mapData = {};
  Object.keys(MAP_DAY_OF_WEEK).forEach(
    (index) =>
      (mapData[MAP_DAY_OF_WEEK[index].substring(0, 2)] = {
        index: parseInt(index),
        attributes: []
      })
  );

  const dayOfWeekData = {};
  Object.values(campaign).forEach((item) => {
    const { attributes } = item;
    const date = dayjs(attributes.created_at).format("dd");
    const attributesData = {
      date,
      ...attributes,
      time_range: `${MAP_TIME_INDEX[attributes.hour_label]} - ${
        MAP_TIME_INDEX[getNextHour(attributes.hour_label)]
      }`
    };
    const day = MAP_DAY_OF_WEEK[attributes.day_of_week_label];
    if (dayOfWeekData[day]) {
      const attributes = dayOfWeekData[day];
      const attribute = attributes.find((attr) => date === attr.date);
      if (attribute) {
        // replace if new attribute has bigger hourly_count
        if (attribute.hourly_count < attributesData.hourly_count)
          attribute.hourly_count = attributesData.hourly_count;
      } else {
        dayOfWeekData[day].push(attributesData);
      }
    } else {
      dayOfWeekData[day] = [attributesData];
    }
    mapData[date].attributes.push(attributesData);
  });

  const series = Object.values(mapData)
    .sort((a, b) => a.index - b.index)
    .reverse()
    .map((item) => {
      const day = MAP_DAY_OF_WEEK[item.index].substring(0, 2);
      const data = Array(TWENTY_FOUR_HOURS)
        .fill()
        .map((hour, index) => {
          const attributes = item.attributes.find(
            (attribute) => parseInt(attribute.hour_label, 10) === index
          );

          const xAXisLabel = MAP_TIME_INDEX[index];
          return {
            y: attributes?.hourly_count || 0,
            x: ["12AM", "12PM"].includes(xAXisLabel)
              ? xAXisLabel
              : xAXisLabel.replace(/\D/g, "")
          };
        });
      return {
        data,
        name: day
      };
    });

  const options = {
    dataLabels: {
      enabled: false
    },
    title: {
      text: ""
    },
    plotOptions: {
      heatmap: {
        shadeIntensity: 0.5,
        radius: 0,
        colorScale: {
          ranges: [
            {
              from: 0,
              to: 0,
              name: "No activity",
              color: "#dde0e5"
            },
            {
              from: 1,
              to: 10,
              name: "Less than 10 activities",
              color: "#a4b9e3"
            },
            {
              from: 10,
              to: 100000000000,
              name: "Over 10 activities",
              color: "#7788aa"
            }
          ]
        }
      }
    }
  };
  return { series, options, dayOfWeekData };
};
