import PropTypes from "prop-types";
import { connect } from "react-redux";

import { removeToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";

const NoNumber = ({ resource, toggleBuyModal, componentId, removeToastr }) => {
  // todo: permissions

  const handleDelete = () => removeToastr({ id: componentId, resource });

  const onOpenBuyModal = () => {
    toggleBuyModal();
    handleDelete();
  };

  return (
    <div className="notification-details-wrapper">
      <i className="fas fa-times notification-close" onClick={handleDelete} />
      You don't have any numbers to send a message
      <button onClick={onOpenBuyModal} type="button">
        Buy a number
      </button>
    </div>
  );
};

NoNumber.propTypes = {
  resource: PropTypes.string.isRequired,
  removeToastr: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  toggleBuyModal: PropTypes.func.isRequired
};

const ConnectedComponent = connect(null, { removeToastr })(NoNumber);

const getNoNumberNotification = (resource, toggleBuyModal, componentId) => (
  <ConnectedComponent resource={resource} componentId={componentId} toggleBuyModal={toggleBuyModal} />
);

export default getNoNumberNotification;
