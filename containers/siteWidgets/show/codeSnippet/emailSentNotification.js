import PropTypes from "prop-types";
import { connect } from "react-redux";

import { removeToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";

const EmailSentNotification = ({ componentId, removeToastr }) => {
  const handleDelete = () => {
    const data = {
      id: componentId,
      resource: "site_widgets"
    };
    removeToastr(data);
  };

  return (
    <div className="notification-details-wrapper">
      Code Snippet Has Been Sent
      <i className="fas fa-times notification-close" onClick={handleDelete} />
    </div>
  );
};

EmailSentNotification.propTypes = {
  removeToastr: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired
};

const mapDispatchToProps = (dispatch) => ({
  removeToastr: (data) => dispatch(removeToastr(data))
});

export default connect(null, mapDispatchToProps)(EmailSentNotification);
