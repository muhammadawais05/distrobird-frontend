import dayjs from "dayjs";
import PropTypes from "prop-types";

const Component = ({ conversation }) => {
  const getDateTimeFormat = () => {
    const now = dayjs();
    const lastContactEventAt = dayjs(
      conversation.attributes.last_contact_event_at
    );

    let format;
    if (now.isSame(lastContactEventAt, "day")) {
      format = "h:mm A";
    } else if (now.isSame(lastContactEventAt, "week")) {
      format = "ddd h:mm A";
    } else {
      format = "MM/DD/YYYY";
    }

    return format;
  };

  return (
    <div className="conversation-date-time">
      {dayjs(conversation.attributes.last_contact_event_at).format(
        getDateTimeFormat()
      )}
    </div>
  );
};

Component.propTypes = {
  conversation: PropTypes.instanceOf(Object).isRequired
};

export default Component;
