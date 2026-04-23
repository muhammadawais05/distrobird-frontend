import PropTypes from "prop-types";
import { connect } from "react-redux";

const Component = () => {
  return (
    <>
      <div className="user-info-block">
        <b className="user-info-head">Campaigns</b>
      </div>
      <div className="user-info-block is-left">
        <div className="user-info-head">
          <b>Benefit Concert Invite</b>
        </div>
        <p>
          Joined: <span className="user-info">Yesterday</span> — Current step: <span className="user-info">Step 2</span>
        </p>
      </div>
      <div className="user-info-block is-left">
        <div className="user-info-head">
          <b>Project Red</b>
        </div>
        <p>
          Joined: <span className="user-info">9 days ago</span> — Current step:{" "}
          <span className="user-info">Step 4</span>
        </p>
      </div>
    </>
  );
};

Component.propTypes = {
  // TODO
};

export default connect(null, {})(Component);
