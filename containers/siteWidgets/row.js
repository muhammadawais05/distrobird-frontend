import PropTypes from "prop-types";
import { useMemo } from "react";

import Image from "../../components/image";
import { formatTableDate } from "../../lib/dateUtil";
import { checkMemberCan } from "../common/can/member";
import editCommentImage from "../../public/images/edit-comment.svg";
import deleteCommentRedImage from "../../public/images/delete-comment-red.svg";
import { EDIT_SITE_WIDGETS, DELETE_SITE_WIDGETS } from "../../config/ability/constants";

const EDIT_ACTIONS = [EDIT_SITE_WIDGETS];
const DELETE_ACTIONS = [DELETE_SITE_WIDGETS];

const SiteWidgetRow = ({ auth, index, siteWidget, routeToShowPage, deleteSelectedSiteWidget }) => {
  const { attributes, id } = siteWidget;

  const isEnabled = (enabled) => (enabled ? "Enabled" : "Disabled");

  const canEdit = useMemo(() => checkMemberCan({ auth, actions: EDIT_ACTIONS }), [auth]);
  const canDelete = useMemo(() => checkMemberCan({ auth, actions: DELETE_ACTIONS }), [auth]);

  return (
    <div className="table-row">
      <div className="table-cell">{index + 1}</div>
      <div className="table-cell" onClick={() => routeToShowPage(id)} aria-haspopup="true">
        <a>{attributes.name}</a>
      </div>
      <div className="table-cell">
        <span>{formatTableDate(attributes.created_at)}</span>
      </div>
      <div className="table-cell">
        <span className={`table-label${attributes.installed ? " green" : ""}`}>
          {attributes.installed ? "Installed" : "Not Installed"}
        </span>
      </div>
      <div className="table-cell">
        <span>{attributes.website_url}</span>
      </div>
      <div className="table-cell">
        <span>{isEnabled(attributes.form_submission_enabled)} </span>
      </div>
      <div className="table-cell">
        <span>{isEnabled(attributes.in_app_messaging_enabled)} </span>
      </div>
      <div className="table-cell">
        <span>{isEnabled(attributes.call_widget_enabled)} </span>
      </div>
      <div className="table-cell">
        <div className="table-cell-item">
          <div
            aria-haspopup="true"
            onClick={() => routeToShowPage(id)}
            className={`table-button ${!canEdit && "disabled"}`}
          >
            <Image src={editCommentImage} className="edit" alt="edit" />
            {!canEdit && (
              <div className="tooltip-group is-down is-left">
                <div className="tooltip-content">
                  You are not permitted to edit.
                  <div className="tooltip-content-ext" />
                </div>
              </div>
            )}
          </div>
          &nbsp;&nbsp;
          <div className={`table-button ${!canDelete && "disabled"}`} onClick={() => deleteSelectedSiteWidget(id)}>
            <Image
              alt="Delete icon"
              role="presentation"
              src={deleteCommentRedImage}
              onClick={() => deleteSelectedSiteWidget(id)}
            />
            {!canDelete && (
              <div className="tooltip-group is-down is-left">
                <div className="tooltip-content">
                  You are not permitted to delete.
                  <div className="tooltip-content-ext" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

SiteWidgetRow.propTypes = {
  routeToShowPage: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  deleteSelectedSiteWidget: PropTypes.func.isRequired,
  siteWidget: PropTypes.instanceOf(Object).isRequired
};

export default SiteWidgetRow;
