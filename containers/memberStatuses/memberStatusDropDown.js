import dayjs from "dayjs";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";
import duration from "dayjs/plugin/duration";
import relativeTime from "dayjs/plugin/relativeTime";

import Image from "../../components/image";
import alertCircleImage from "../../public/images/alert-circle.svg";
import setActiveStatus from "../../actions/memberStatuses/setActiveStatus";
import createMemberStatus from "../../actions/memberStatuses/createMemberStatus";

dayjs.extend(duration);
dayjs.extend(relativeTime);

const MemberStatusDropDown = ({ online, indexData, setShowStatuses, setActiveStatus, createMemberStatus }) => {
  const [updating, setUpdating] = useState(false);

  const onStatusSelect = (statusId) => {
    if (!online || updating) return;

    setUpdating(true);
    createMemberStatus({ status_id: statusId })
      .then((res) => {
        setActiveStatus({ activeStatus: res });
        setShowStatuses(false);
      })
      .finally(() => setUpdating(false));
  };

  const renderStatuses = () => {
    return Object.values(indexData.status || {}).map((item) => (
      <div
        key={item.id}
        onClick={() => onStatusSelect(item.id)}
        className={`user-status-item ${item.attributes.active ? "is-active" : ""} `}
      >
        <p className="user-status-wrapper left">
          <span className="user-status">
            <span className="user-status-indicator" style={{ backgroundColor: item.attributes.color_code }} />{" "}
            {item.attributes.name}{" "}
            <small>Duration: {dayjs.duration(item.attributes.total_status_duration, "seconds").humanize()}</small>
          </span>
        </p>
        <span>
          <i className="fas fa-check fa-sm" />
        </span>
      </div>
    ));
  };

  return (
    <div
      role="menu"
      id="dropdown-menu1"
      className="dropdown-menu assign-conversation for-user-status for-sidebar is-opened"
    >
      <div className="dropdown-content">
        <div className="dropdown-menu-body ">
          <div className="user-status-item no-hover">
            <p className="user-status-wrapper warning">
              <Image src={alertCircleImage} alt="" />
              &nbsp;Can only receive calls on ready status
            </p>
          </div>
          {renderStatuses()}
        </div>
      </div>
    </div>
  );
};

MemberStatusDropDown.propTypes = {
  online: PropTypes.bool.isRequired,
  setActiveStatus: PropTypes.func.isRequired,
  setShowStatuses: PropTypes.func.isRequired,
  createMemberStatus: PropTypes.func.isRequired,
  indexData: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { setActiveStatus, createMemberStatus })(MemberStatusDropDown);
