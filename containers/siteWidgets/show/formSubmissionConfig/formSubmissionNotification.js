import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";

import { removeToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";

const FormSubmissionNotification = ({ componentId }) => {
  const dispatch = useDispatch();
  const message = useSelector((state) => state.siteWidgetFormSubmission.notificationMessage) || "";

  const handleDelete = () => {
    const data = {
      id: componentId,
      resource: "form_submissions"
    };
    dispatch(removeToastr(data));
  };

  return (
    <div className="notification-details-wrapper">
      {message}
      <i className="fas fa-times notification-close" onClick={handleDelete} />
    </div>
  );
};

FormSubmissionNotification.propTypes = {
  componentId: PropTypes.string.isRequired
};

export default FormSubmissionNotification;
