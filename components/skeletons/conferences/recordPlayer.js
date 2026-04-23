import PropTypes from "prop-types";

import LineSkeleton from "../common/line";

const RecordPlayer = () => {
  return (
    <div className="recording-controls-wrapper">
      <div className="recording-wrapper">
        <div className="recording-player">
          <div className="recording-action-wrapper">
            <LineSkeleton width={30} height={30} />
            &nbsp;
            <LineSkeleton width={30} height={30} />
            &nbsp;
            <LineSkeleton width={30} height={30} />
            &nbsp;
            <LineSkeleton width={173} height={20} />
          </div>
          &nbsp;
          <LineSkeleton width={70} height={20} />
          &nbsp; &nbsp;
        </div>
        <div className="dropdown play-speed">
          <LineSkeleton width={40} height={20} />
        </div>
      </div>
    </div>
  );
};

RecordPlayer.propTypes = {};

export default RecordPlayer;
