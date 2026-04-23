import dayjs from "dayjs";
import PropTypes from "prop-types";

const EventTime = ({ contactEvent, render }) => render(dayjs(contactEvent.attributes.event_at).format("h:mma"));

EventTime.propTypes = {
  render: PropTypes.func.isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired
};

export default EventTime;
