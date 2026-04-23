import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useEffect, useState } from "react";

import { removeError } from "../../../../reducers/error/errorReducer";
import { removeToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";

const Error500 = ({ removeToastr, componentId, errorMessage, removeError }) => {
  const [errorData, setErrorData] = useState({});

  useEffect(() => {
    errorMessage.forEach((item) => {
      if (item.id === componentId) {
        setErrorData(item);
      }
    });
  }, []);

  const handleDelete = () => {
    const data = {
      id: componentId,
      resource: "errors"
    };
    removeToastr(data);
    removeError(componentId);
  };

  return (
    <div className="notification-details-wrapper">
      {errorData.detail}
      <i className="fas fa-times notification-close" onClick={handleDelete} />
    </div>
  );
};

Error500.propTypes = {
  removeError: PropTypes.func.isRequired,
  removeToastr: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  errorMessage: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = (state) => {
  const { error } = state;
  return {
    errorMessage: error.errorMessage
  };
};

const mapDispatchToProps = (dispatch) => ({
  removeError: (id) => dispatch(removeError(id)),
  removeToastr: (data) => dispatch(removeToastr(data))
});

export default connect(mapStateToProps, mapDispatchToProps)(Error500);
