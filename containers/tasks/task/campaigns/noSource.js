import PropTypes from "prop-types";
import { v4 as uuidv4 } from "uuid";
import { connect } from "react-redux";

import { removeToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";

const Component = ({ text, componentId, removeToastr }) => {
  const handleDelete = () => {
    const data = {
      id: componentId,
      resource: "no_campaign_source"
    };
    removeToastr(data);
  };

  return (
    <div className="notification-details-wrapper">
      {text}
      <i onClick={handleDelete} className="fas fa-times notification-close" />
    </div>
  );
};

Component.propTypes = {
  text: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired
};

const ComponentWrapper = connect(null, { removeToastr })(Component);

const noSource = (text) => {
  const Notification = ({ componentId }) => <ComponentWrapper text={text} componentId={componentId} />;

  Notification.propTypes = {
    componentId: PropTypes.string.isRequired
  };

  return {
    no_campaign_source: [
      {
        id: uuidv4(),
        component: Notification,
        resource: "no_campaign_source",
        wrapperClassName: "notification-card for-post-action"
      }
    ]
  };
};

noSource.propTypes = {
  removeToastr: PropTypes.func.isRequired
};

export default noSource;
