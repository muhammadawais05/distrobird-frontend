import PropTypes from "prop-types";
import { connect } from "react-redux";

import getPath from "../../../../../config/url";
import { stringifyUrlAndParams } from "../../../../../lib/object";
import showMember from "../../../../../actions/members/showMember";
import { onMemberUpdated } from "../../../../../lib/resourceUtil/auth";
import { removeToastr, removeResourceToastrs } from "../../../../../reducers/toastrBox/toastrBoxReducer";

const RoleChanged = ({ auth, showMember, componentId, removeToastr, removeResourceToastrs }) => {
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
        removeResourceToastrs({ resource: "roles" });
      })
      .catch((error) => error);
  };

  const handleDelete = () => {
    removeToastr({ id: componentId, resource: "roles" });
  };

  return (
    <div className="notification-details-wrapper">
      <i className="fas fa-times notification-close" onClick={handleDelete} />
      Your role has been updated!
      <button onClick={updateMemberPermissions} type="button">
        Click to update your permissions!
      </button>
    </div>
  );
};

RoleChanged.propTypes = {
  showMember: PropTypes.func.isRequired,
  removeToastr: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  removeResourceToastrs: PropTypes.func.isRequired
};

const mapStateToProps = ({ auth }) => ({ auth });

export default connect(mapStateToProps, {
  showMember,
  removeToastr,
  removeResourceToastrs
})(RoleChanged);
