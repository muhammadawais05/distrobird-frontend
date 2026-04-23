import PropTypes from "prop-types";
import { connect } from "react-redux";

import { removeToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import { replaceContactEvents } from "../../../../reducers/inbox/contactEventsReducer";

const NoChannel = ({ resource, channelType, componentId, removeToastr, replaceContactEvents }) => {
  // todo: permissions

  const handleDelete = () => removeToastr({ id: componentId, resource });

  const onOpenSlideout = () => replaceContactEvents({ tabName: "About", openSlideout: true }).then(handleDelete);

  return (
    <div className="notification-details-wrapper">
      <i className="fas fa-times notification-close" onClick={handleDelete} />
      This contact doesn't have {channelType}
      <button onClick={onOpenSlideout} type="button">
        Add {channelType}
      </button>
    </div>
  );
};

NoChannel.propTypes = {
  resource: PropTypes.string.isRequired,
  removeToastr: PropTypes.func.isRequired,
  channelType: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
  replaceContactEvents: PropTypes.func.isRequired
};

const ConnectedComponent = connect(null, {
  removeToastr,
  replaceContactEvents
})(NoChannel);

const getNoChannelNotification = (resource, componentId, channelType) => {
  return <ConnectedComponent resource={resource} channelType={channelType} componentId={componentId} />;
};

export default getNoChannelNotification;
