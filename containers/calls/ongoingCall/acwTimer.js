import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useEffect, useState, useCallback } from "react";

import createMemberStatus from "../../../actions/memberStatuses/createMemberStatus";

const AcwTimer = ({ log, extendAcw, setExtendAcw, currentCallData, createMemberStatus }) => {
  const timeout = useRef();
  const acwTime = (currentCallData.callCampaign?.attributes?.acw_time || currentCallData.call_setting.acw_time) * 60;

  const [second, setSecond] = useState(acwTime % 60);
  const [hour, setHour] = useState(parseInt((acwTime % 86400) / 3600));
  const [minute, setMinute] = useState(parseInt((acwTime % 3600) / 60));
  const [day, setDay] = useState(parseInt((acwTime % (86400 * 30)) / 86400));

  const setTimer = useCallback(() => {
    if (second) {
      setSecond(second - 1);
    } else {
      setSecond(59);
      if (minute) {
        setMinute(minute - 1);
      } else {
        setMinute(59);
        if (hour) {
          setHour(hour - 1);
        } else {
          setHour(23);
          setDay(day - 1);
        }
      }
    }
  }, [day, hour, minute, second]);

  const perSecond = useCallback(() => {
    if (second || hour || minute || day) {
      setTimer();
    } else {
      clearTimeout(timeout.current);
    }
  }, [day, hour, minute, second, setTimer]);

  useEffect(() => {
    if (!second && !hour && !minute && !day) {
      if (extendAcw === "extend") {
        const overrideAcwTime =
          (currentCallData.callCampaign?.attributes?.max_acw_override_time ||
            currentCallData.call_setting.max_acw_override_time) * 60;
        setMinute(parseInt((overrideAcwTime % 3600) / 60));
        setHour(parseInt((overrideAcwTime % 86400) / 3600));
        setDay(parseInt((overrideAcwTime % (86400 * 30)) / 86400));
        setSecond(overrideAcwTime % 60);
        setExtendAcw("extended");
        createMemberStatus({ call_status: "in_extended_acw" });
      } else {
        log();
      }
    }
  }, [
    log,
    day,
    hour,
    second,
    minute,
    extendAcw,
    setExtendAcw,
    createMemberStatus,
    currentCallData.call_setting?.max_acw_override_time,
    currentCallData.call_setting?.enable_acw_time_override,
    currentCallData.callCampaign?.attributes?.max_acw_override_time,
    currentCallData.callCampaign?.attributes?.enable_acw_time_override
  ]);

  if (!timeout.current) timeout.current = setTimeout(perSecond, 1000);

  useEffect(() => {
    return () => clearTimeout(timeout.current);
  }, []);

  useEffect(() => {
    if (extendAcw === "extended") {
      clearTimeout(timeout.current);
      timeout.current = setTimeout(perSecond, 1000);
    }
  }, [extendAcw]);

  useEffect(() => {
    timeout.current = setTimeout(perSecond, 1000);
  }, [second]);

  const renderUnit = (unit) => {
    if (unit > 9) return unit;
    return `0${unit}`;
  };

  const renderTime = () => {
    let time = `${renderUnit(minute)}:${renderUnit(second)}`;
    if (day) {
      time = `${renderUnit(day)}:${renderUnit(hour)}:${time}`;
    } else if (hour) {
      time = `${renderUnit(hour)}:${time}`;
    }

    return time;
  };

  return <>{renderTime()}</>;
};

AcwTimer.propTypes = {
  log: PropTypes.func.isRequired,
  extendAcw: PropTypes.bool.isRequired,
  setExtendAcw: PropTypes.func.isRequired,
  createMemberStatus: PropTypes.func.isRequired,
  currentCallData: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { createMemberStatus })(AcwTimer);
