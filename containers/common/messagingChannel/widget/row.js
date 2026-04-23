import Router from "next/router";
import PropTypes from "prop-types";
import { connect } from "react-redux";

import getPath from "../../../../config/url";
import { formatTableDateTime } from "../../../../lib/dateUtil";
import updatePrompt from "../../../../actions/prompt/updatePrompt";
import updateSiteWidgetAssignable from "../../../../actions/siteWidgets/updateSiteWidgetAssignable";

const isEnabled = (enabled) =>
  enabled ? (
    <span className="widget-item-val enabled">Enabled</span>
  ) : (
    <span className="widget-item-val disabled">Disabled</span>
  );

const WidgetRow = ({
  auth,
  canEdit,
  isDefault,
  canAssign,
  siteWidget,
  updatePrompt,
  assignableName,
  mutateDataResource,
  updateSiteWidgetAssignable
}) => {
  const editSelectedSiteWidget = () => {
    const showSiteWidgetPath = getPath("showSiteWidgetPath", {
      id: siteWidget.id,
      organization_id: auth.organization.attributes.slug
    }).as;
    Router.push(showSiteWidgetPath);
  };

  const unassignWidget = () => {
    return updateSiteWidgetAssignable({ id: siteWidget.id })
      .then(() => {
        mutateDataResource("site_widget", siteWidget.id);
        updatePrompt({ open: false });
      })
      .catch();
  };

  const triggerUnassign = () => {
    updatePrompt({
      open: true,
      callback: unassignWidget,
      headerText: "Un-assign site widget",
      message: `Unassign ${siteWidget.attributes.name} from ${assignableName}?`
    });
  };

  return (
    <div className="settings-misc-outer-widget-container no-pr">
      <div className="settings-misc-widget-container">
        <div className="settings-misc-inner-widget-item">
          <span className="widget-item-title">Name</span>
          <span className="widget-item-val">{siteWidget.attributes.name}</span>
        </div>
        <div className="settings-misc-inner-widget-item">
          <span className="widget-item-title">Created</span>
          <span className="widget-item-val">{formatTableDateTime(siteWidget.attributes.created_at, "DD/MM/YYYY")}</span>
        </div>
        <div className="settings-misc-inner-widget-item">
          <span className="widget-item-title">Status</span>
          <span className="widget-item-val">{siteWidget.attributes.installed ? "Installed" : "Not Installed"}</span>
        </div>
        <div className="settings-misc-inner-widget-item">
          <span className="widget-item-title">URL</span>
          <span className="widget-item-val">{siteWidget.attributes.website_url}</span>
        </div>
        <div className="settings-misc-inner-widget-item">
          <span className="widget-item-title">Form tracking</span>
          {isEnabled(siteWidget.attributes.form_submission_enabled)}
        </div>

        <div className="settings-misc-inner-widget-item">
          <span className="widget-item-title">SMS Chat</span>
          {isEnabled(siteWidget.attributes.messenger_enabled)}
        </div>
        <div className="settings-misc-inner-widget-item">
          <span className="widget-item-title">Call Chat</span>
          {isEnabled(siteWidget.attributes.call_widget_enabled)}
        </div>
      </div>
      <div className="settings-misc-inner-widget-item-footer">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              {!canEdit && (
                <button
                  type="button"
                  onClick={editSelectedSiteWidget}
                  className="button is-small is-rounded is-outlined"
                >
                  Edit
                </button>
              )}
            </div>
          </div>
          <div className="level-right">
            <div className="level-item">
              {!isDefault && canAssign && (
                <button
                  type="button"
                  onClick={triggerUnassign}
                  className="button is-small is-outlined is-danger is-rounded"
                >
                  Unassign
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

WidgetRow.propTypes = {
  canEdit: PropTypes.bool.isRequired,
  isDefault: PropTypes.bool.isRequired,
  canAssign: PropTypes.bool.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  assignableName: PropTypes.string.isRequired,
  mutateDataResource: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  siteWidget: PropTypes.instanceOf(Object).isRequired,
  updateSiteWidgetAssignable: PropTypes.func.isRequired
};

export default connect(null, { updatePrompt, updateSiteWidgetAssignable })(WidgetRow);
