import PropTypes from "prop-types";
import { connect } from "react-redux";

import { removeToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";

const PostActionNotification = ({ auth, options, resource, actionObj, componentId, removeToastr }) => {
  const handleDelete = () => {
    const data = {
      id: componentId,
      resource: "post_actions"
    };
    removeToastr(data);
  };

  const onClick = (idx) => {
    actionObj.actions[idx].onClick({ auth, resource, options });
    handleDelete();
  };

  return (
    <>
      <div className="notification-card-header">
        <span role="img" aria-label="" className="notification-emoji">
          🎉
        </span>
        <div className="header-text">{actionObj.greeting}</div>
        <button type="button" onClick={handleDelete} className="button is-outlined">
          Close
        </button>
      </div>
      {actionObj.actions?.length ? (
        <div className="notification-card-body">
          {actionObj.actions.map((action, idx) => (
            <button type="button" key={action.label} className="button is-black" onClick={() => onClick(idx)}>
              <span>{action.label}</span>
              <span className="icon is-small">
                <i className="fas fa-angle-right" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      ) : (
        ""
      )}
    </>
  );
};

PostActionNotification.defaultProps = {
  options: undefined,
  resource: undefined
};

PostActionNotification.propTypes = {
  options: PropTypes.instanceOf(Object),
  resource: PropTypes.instanceOf(Object),
  removeToastr: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  actionObj: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ auth }) => {
  return { auth };
};

export default connect(mapStateToProps, { removeToastr })(PostActionNotification);
