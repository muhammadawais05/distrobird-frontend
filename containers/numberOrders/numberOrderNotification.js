import Router from "next/router";
import PropTypes from "prop-types";
import { connect } from "react-redux";

import getPath from "../../config/url";
import { removeToastr } from "../../reducers/toastrBox/toastrBoxReducer";

const numbersPathHref = getPath("numbersPath").href;

const NumberOrderNotification = ({ auth, componentId, removeToastr }) => {
  const onNumbersPage = () => Router.pathname === numbersPathHref;

  const handleDelete = () => {
    removeToastr({ id: componentId, resource: "number_orders" });
  };

  const onClick = () => {
    if (onNumbersPage()) {
      Router.reload();
    } else {
      handleDelete();
      const path = getPath("numbersPath", {
        organization_id: auth.organization.attributes.slug
      }).as;
      Router.push(path);
    }
  };

  return (
    <div className="notification-details-wrapper">
      <i className="fas fa-times notification-close" onClick={handleDelete} />
      Your number order is complete!
      <button type="button" onClick={onClick}>
        {onNumbersPage() ? "Reload" : "View"}
      </button>
    </div>
  );
};

NumberOrderNotification.propTypes = {
  removeToastr: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ auth }) => ({ auth });

export default connect(mapStateToProps, { removeToastr })(NumberOrderNotification);
