import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useEffect, useCallback } from "react";

import { removeError } from "../../../reducers/error/errorReducer";
import { removeToastr } from "../../../reducers/toastrBox/toastrBoxReducer";

const ToastrBox = (props) => {
  const { resource, component, autoDismiss, componentId, removeError, removeToastr, autoDismissTimeout } = props;

  const [progress, setProgres] = useState(0);

  const closeToastrBox = useCallback(() => {
    const data = {
      resource,
      id: componentId
    };
    removeToastr(data);
    removeError(componentId);
  }, [resource, componentId, removeToastr, removeError]);

  if (!progress && autoDismiss) {
    setTimeout(() => {
      setProgres(progress + 1);
    }, 1000);
  }

  useEffect(() => {
    if (progress >= (autoDismissTimeout || 6)) {
      closeToastrBox();
    } else {
      setTimeout(() => {
        setProgres(progress + 1);
      }, 1000);
    }
  }, [progress, autoDismiss, autoDismissTimeout, closeToastrBox]);

  const Toast = component;

  return <Toast {...props} />;
};

ToastrBox.defaultProps = {
  autoDismiss: false,
  autoDismissTimeout: undefined
};

ToastrBox.propTypes = {
  autoDismiss: PropTypes.bool,
  autoDismissTimeout: PropTypes.number,
  resource: PropTypes.string.isRequired,
  removeError: PropTypes.func.isRequired,
  removeToastr: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  component: PropTypes.instanceOf(Object).isRequired
};

const mapDispatchToProps = (dispatch) => ({
  removeError: (id) => dispatch(removeError(id)),
  removeToastr: (data) => dispatch(removeToastr(data))
});

export default connect(null, mapDispatchToProps)(ToastrBox);
