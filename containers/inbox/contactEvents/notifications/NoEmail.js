import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";

import getPath from "../../../../config/url";
import { getModelName } from "../../../../config/modelMap";
import { removeToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";

const NoEmail = ({ resource, componentId, assignableId, removeToastr, assignableType, organizationSlug }) => {
  // todo: permissions

  const router = useRouter();

  const handleDelete = () => removeToastr({ id: componentId, resource });

  const onConnectEmail = () => {
    router
      .push(
        getPath(getModelName(assignableType) === "team" ? "teamPath" : "showMemberPath", {
          id: assignableId,
          organization_id: organizationSlug
        }).as
      )
      .then(handleDelete);
  };

  return (
    <div className="notification-details-wrapper">
      <i className="fas fa-times notification-close" onClick={handleDelete} />
      You don't have any email account connected
      <button onClick={onConnectEmail} type="button">
        Connect email
      </button>
    </div>
  );
};

NoEmail.propTypes = {
  resource: PropTypes.string.isRequired,
  removeToastr: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  assignableId: PropTypes.number.isRequired,
  assignableType: PropTypes.string.isRequired,
  organizationSlug: PropTypes.string.isRequired
};

const ConnectedComponent = connect(null, { removeToastr })(NoEmail);

const getNoEmailNotification = (resource, componentId, organizationSlug, assignableType, assignableId) => (
  <ConnectedComponent
    resource={resource}
    componentId={componentId}
    assignableId={assignableId}
    assignableType={assignableType}
    organizationSlug={organizationSlug}
  />
);

export default getNoEmailNotification;
