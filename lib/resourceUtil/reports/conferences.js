import dayjs from "dayjs";
import { formatFloat } from "../../object";

export const generateCallStat = ({ conference, organization_stat }) => {
  const { attributes } = Object.values(organization_stat || conference)[0];
  const stat = {
    missed_calls_count: attributes.missed_calls_count,
    inbound_calls_count: attributes.inbound_calls_count,
    outbound_calls_count: attributes.outbound_calls_count,
    abandoned_calls_count: attributes.abandoned_calls_count,
    deflected_calls_count: attributes.deflected_calls_count,
    callback_requests_count: attributes.callback_requests_count,
    short_abandoned_calls_count: attributes.short_abandoned_calls_count,
    inbound_call_duration_total: attributes.inbound_call_duration_total,
    outbound_call_duration_total: attributes.outbound_call_duration_total,
    campaign_outbound_calls_count: attributes.campaign_outbound_calls_count
  };
  stat.calls_count = stat.inbound_calls_count + stat.outbound_calls_count;
  stat.inbound_calls_percent = formatFloat(
    ((stat.inbound_calls_count / stat.calls_count) * 100.0 || 0).toFixed(2)
  );
  stat.outbound_calls_percent = formatFloat(
    ((stat.outbound_calls_count / stat.calls_count) * 100.0 || 0).toFixed(2)
  );
  stat.campaign_outbound_calls_percent = formatFloat(
    (
      (stat.campaign_outbound_calls_count / stat.outbound_calls_count) *
        100.0 || 0
    ).toFixed(2)
  );
  stat.one_off_outbound_percent = formatFloat(
    (
      ((stat.outbound_calls_count - stat.campaign_outbound_calls_count) /
        stat.outbound_calls_count) *
        100.0 || 0
    ).toFixed(2)
  );
  stat.call_duration_total =
    stat.inbound_call_duration_total + stat.outbound_call_duration_total;
  return stat;
};

export const generateStatusStat = ({ data: { data } }) => {
  const stat = { on_pause: 0 };
  const callKeys = {
    Free: "free",
    Ready: "ready",
    Online: "online",
    Offline: "offline",
    "In acw": "in_acw",
    "In call": "on_call",
    "In extended acw": "in_extended_acw"
  };
  data.forEach(({ attributes: { name, members_count: membersCount } }) => {
    const key = callKeys[name];
    if (key) {
      stat[key] = membersCount;
    } else {
      stat.on_pause += membersCount;
    }
  });
  return stat;
};

export const generateDailyCallStat = (attributes) => {
  const stat = {
    missed_calls_count: attributes.missed_calls_count,
    ivr_duration_total: attributes.ivr_duration_total,
    inbound_calls_count: attributes.inbound_calls_count,
    answered_calls_count: attributes.answered_calls_count,
    declined_calls_count: attributes.declined_calls_count,
    outbound_calls_count: attributes.outbound_calls_count,
    waiting_period_total: attributes.waiting_period_total,
    abandoned_calls_count: attributes.abandoned_calls_count,
    deflected_calls_count: attributes.deflected_calls_count,
    callback_requests_count: attributes.callback_requests_count,
    inbound_call_duration_total: attributes.inbound_call_duration_total,
    short_abandoned_calls_count: attributes.short_abandoned_calls_count,
    outbound_call_duration_total: attributes.outbound_call_duration_total,
    campaign_outbound_calls_count: attributes.campaign_outbound_calls_count,
    pending_callback_requests_count: attributes.pending_callback_requests_count,
    calls_answered_within_sla_count: attributes.calls_answered_within_sla_count
  };
  stat.average_inbound_call_duration = formatFloat(
    (stat.inbound_call_duration_total / stat.inbound_calls_count || 0).toFixed(
      2
    )
  );
  stat.average_outbound_call_duration = formatFloat(
    (
      stat.outbound_call_duration_total / stat.outbound_calls_count || 0
    ).toFixed(2)
  );
  stat.percentage_calls_answered_within_sla_count = formatFloat(
    (
      (stat.calls_answered_within_sla_count / stat.answered_calls_count) *
        100 || 0
    ).toFixed(2)
  );
  stat.average_waiting_time = stat.inbound_calls_count
    ? stat.waiting_period_total / stat.inbound_calls_count || 0
    : 0;
  stat.average_ivr_time = stat.inbound_calls_count
    ? stat.ivr_duration_total / stat.inbound_calls_count || 0
    : 0;
  return stat;
};

const getChartLabel = (created_at, created_at_part) => {
  if (created_at_part === "year") {
    const year = dayjs(created_at).year();
    return `${year} - ${year + 1}`;
  }
  if (created_at_part === "month") {
    const date = dayjs(created_at);
    return `${date.format("MMM, YYYY")}`;
  }
  if (created_at_part === "week") {
    const date = dayjs(created_at).subtract(1, "day").startOf("week");
    const nextDate = dayjs(created_at).subtract(1, "day").endOf("week");
    return `${date.add(1, "day").format("DD/MMM/YYYY")} - ${nextDate
      .add(1, "day")
      .format("DD/MMM/YYYY")}`;
  }
  if (created_at_part === "day") {
    const date = dayjs(created_at);
    return `${date.format("DD/MMM/YYYY")}`;
  }
  if (created_at_part === "hour") {
    const date = dayjs(created_at).startOf("hour");
    const nextDate = dayjs(created_at).endOf("hour");
    return `${date.format("ha")} - ${nextDate.format("h:mma")}`;
  }
  return "";
};

export const getCallChartOptions = (data) => {
  if (!data.length) return;

  const config = {
    options: {
      plotOptions: {
        bar: {
          dataLabels: {
            position: "top"
          },
          columnWidth: "30%"
        }
      },
      dataLabels: {
        style: {
          colors: ["#aaa"]
        }
      },
      stroke: {
        width: 1,
        show: true,
        colors: ["#fff"]
      },
      xaxis: { categories: [""] }
      // colors: ["#2E93fA", "#66DA26", "#546E7A", "#E91E63", "#FF9800"]
    },
    series: []
  };

  const graphData = {};

  data.forEach(
    ({
      attributes: {
        created_at,
        created_at_part,
        call_purpose_name,
        inbound_calls_count,
        outbound_calls_count,
        call_disposition_name
      }
    }) => {
      const name = call_purpose_name || call_disposition_name;
      const xLabel = getChartLabel(created_at, created_at_part);
      if (!graphData[xLabel]) {
        graphData[xLabel] = {};
      }
      graphData[xLabel][name] = inbound_calls_count + outbound_calls_count;
    }
  );
  const seriesObj = {};
  const labels = Object.keys(graphData).sort();

  labels.forEach((label) => {
    const labelData = graphData[label];
    Object.keys(labelData).forEach((key) => {
      if (!seriesObj[key]) seriesObj[key] = {};
      seriesObj[key][label] = labelData[key];
    });
  });

  const series = [];
  Object.keys(seriesObj).forEach((key) => {
    const obj = { data: [] };
    obj.name = key;
    labels.forEach((label) => {
      obj.data.push(seriesObj[key][label] || 0);
    });
    series.push(obj);
  });
  config.options.xaxis.categories = labels;
  config.series = series;
  return config;
};

export const secondsToMinutes = (number) => {
  if (!number) return "0:00";

  const seconds = number < 1 ? 1 : number;
  const mins = Math.floor(seconds / 60);
  const secs = Math.ceil(seconds % 60);
  return `${mins}:${secs < 10 ? `0${secs}` : secs}`;
};
