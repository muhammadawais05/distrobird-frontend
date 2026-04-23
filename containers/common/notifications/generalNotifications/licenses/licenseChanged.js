import PropTypes from "prop-types";
import { connect } from "react-redux";

import getPath from "../../../../../config/url";
import { stringifyUrlAndParams } from "../../../../../lib/object";
import showMember from "../../../../../actions/members/showMember";
import { onMemberUpdated } from "../../../../../lib/resourceUtil/auth";
import { removeToastr } from "../../../../../reducers/toastrBox/toastrBoxReducer";

const LicenseChanged = ({ auth, showMember, componentId, removeToastr }) => {
  const updateMemberPermissions = () => {
    const url = stringifyUrlAndParams(
      getPath("showMemberPath", {
        id: auth.member.id,
        organization_id: auth.organization.id
      }).as,
      { type: "for_permissions_graph" }
    );

    showMember(url, false)
      .then((response) => {
        onMemberUpdated(response);
        removeToastr({ id: componentId, resource: "licenses" });
      })
      .catch((error) => error);
  };

  const handleDelete = () => {
    removeToastr({ id: componentId, resource: "licenses" });
  };

  return (
    <div className="notification-details-wrapper">
      <i className="fas fa-times notification-close" onClick={handleDelete} />
      Your license has been updated!
      <button onClick={updateMemberPermissions} className="button is-rounded is-success" type="button">
        Update permissions!
      </button>
    </div>
  );
};

LicenseChanged.propTypes = {
  showMember: PropTypes.func.isRequired,
  removeToastr: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ auth }) => ({ auth });

export default connect(mapStateToProps, {
  showMember,
  removeToastr
})(LicenseChanged);
