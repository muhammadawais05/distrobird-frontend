import dayjs from "dayjs";
import PropTypes from "prop-types";

import Image from "../../../components/image";
import { getPersonDefaultInfo } from "../../../lib/resourceUtil/people";

const PersonInfo = ({ task, person, channels, clearbitData }) => {
  const personChannels = (person?.attributes?.default_channel_ids || []).map((channelId) => channels[channelId]);
  const personInfo = getPersonDefaultInfo(person, personChannels, clearbitData);

  const personImage = () => {
    if (personInfo.imageUrl) {
      return (
        <Image alt="task owner avatar" className="task-owner-avatar" src={clearbitData.attributes.email_data.avatar} />
      );
    }
    if (personInfo.initial) {
      return (
        <div className="task-owner-avatar avatar-placeholder" style={{ backgroundColor: personInfo.colorCode }}>
          {personInfo.initial}
        </div>
      );
    }
    return <div className="task-owner-avatar avatar-placeholder">#</div>;
  };

  const personName = () => {
    if (person) {
      return <p className="task-owner-name">{personInfo.name || personInfo.email || personInfo.phone_number}</p>;
    }
    return <p className="task-owner-name">Unknown</p>;
  };

  return (
    <div className="task-owner-group">
      <div className="task-owner-avatar-group">{personImage()}</div>
      <div className="task-details">
        <div className="task-owner-name-group">{personName()}</div>
        <p className="task-due">
          <span className="task-due-head">Due: </span>
          <span className="task-due-item">
            {dayjs(task.attributes.due_date_time_raw).format("MMMM D, YYYY - hh:mm A")}
          </span>
        </p>
      </div>
    </div>
  );
};

PersonInfo.defaultProps = {
  person: undefined,
  channels: undefined,
  clearbitData: undefined
};

PersonInfo.propTypes = {
  person: PropTypes.instanceOf(Object),
  channels: PropTypes.instanceOf(Object),
  clearbitData: PropTypes.instanceOf(Object),
  task: PropTypes.instanceOf(Object).isRequired
};

export default PersonInfo;
