import PropTypes from "prop-types";
import { connect, useDispatch } from "react-redux";

import { removeToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";

const GeneralNotification = ({ resource, componentId, notificationText }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(removeToastr({ id: componentId, resource }));
  };

  return (
    <div className="notification-details-wrapper">
      <i className="fas fa-times notification-close" onClick={handleDelete} />
      {notificationText}
    </div>
  );
};

GeneralNotification.propTypes = {
  resource: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
  notificationText: PropTypes.string.isRequired
};

const mapStateToProps = ({ auth }) => ({ auth });

export default connect(mapStateToProps)(GeneralNotification);
