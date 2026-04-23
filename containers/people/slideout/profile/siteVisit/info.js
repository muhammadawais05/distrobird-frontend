import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

import MapsComponent from "./mapsComponent";

const Info = ({ tabName, infoKeys, latitude, longitude, infoValues, infoLoading }) => {
  return (
    <>
      {infoValues[0] === undefined ? (
        <div className="user-info-block">
          <div className="user-info-head">
            {" "}
            <b>No {tabName} data available</b>{" "}
          </div>
        </div>
      ) : null}
      {infoKeys.map((label, index) => (
        <div className="user-info-block" key={label}>
          <div className="user-info-head">
            <b>{label}</b>
          </div>
          <div className="user-info">
            {infoLoading ? <Skeleton width={150} height={15} /> : infoValues[index] || "--"}
          </div>
        </div>
      ))}

      <MapsComponent latitude={latitude} longitude={longitude} />
    </>
  );
};

Info.defaultProps = {
  tabName: "",
  infoKeys: [],
  infoValues: [],
  infoLoading: false,
  latitude: undefined,
  longitude: undefined
};

Info.propTypes = {
  tabName: PropTypes.string,
  latitude: PropTypes.string,
  longitude: PropTypes.string,
  infoLoading: PropTypes.bool,
  infoKeys: PropTypes.instanceOf(Array),
  infoValues: PropTypes.instanceOf(Array)
};

export default Info;
