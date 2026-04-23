import PropTypes from "prop-types";
import { useRef, useEffect, useState, useCallback } from "react";

const AcwProgressBar = ({ extendAcw, currentCallData }) => {
  const [width, setWidth] = useState(100);

  const timeout = useRef();
  const step = useRef(
    100.0 / ((currentCallData.callCampaign?.attributes?.acw_time || currentCallData.call_setting.acw_time) * 60)
  );

  const perSecond = useCallback(() => {
    if (width) {
      let newWidth = width - step.current;
      if (newWidth < 0) newWidth = 0;
      setWidth(newWidth);
    } else {
      clearTimeout(timeout.current);
    }
  }, [width]);

  useEffect(() => {
    return () => clearTimeout(timeout.current);
  }, []);

  useEffect(() => {
    if (extendAcw === "extended") {
      clearTimeout(timeout.current);
      timeout.current = undefined;
      step.current =
        100.0 /
        ((currentCallData.callCampaign?.attributes?.max_acw_override_time ||
          currentCallData.call_setting.max_acw_override_time) *
          60);
      setWidth(100);
    }
  }, [extendAcw]);

  useEffect(() => {
    timeout.current = setTimeout(perSecond, 1000);
  }, [width]);

  if (!timeout.current) timeout.current = setTimeout(perSecond, 1000);

  return (
    <div className="floating-dialer-progress-bar" role="progressbar">
      <div style={{ width: `${width}%` }} />
    </div>
  );
};

AcwProgressBar.propTypes = {
  extendAcw: PropTypes.bool.isRequired,
  currentCallData: PropTypes.instanceOf(Object).isRequired
};

export default AcwProgressBar;
