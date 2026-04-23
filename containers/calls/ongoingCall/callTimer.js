import { useEffect, useState } from "react";

const CallTimer = () => {
  const [day, setDay] = useState(0);
  const [hour, setHour] = useState(0);
  const [second, setSecond] = useState(0);
  const [minute, setMinute] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (second < 59) {
        setSecond(second + 1);
      } else {
        setSecond(0);
        if (minute < 59) {
          setMinute(minute + 1);
        } else {
          setMinute(0);
          if (hour < 23) {
            setHour(hour + 1);
          } else {
            setHour(0);
            setDay(day + 1);
          }
        }
      }
    }, 1000);
    return () => clearTimeout(timeout);
  }, [second]);

  const renderUnit = unit => {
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

export default CallTimer;
