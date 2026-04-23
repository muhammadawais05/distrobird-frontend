import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState, useCallback } from "react";

import { dispatchOtherReplay } from "../../../../lib/object";
import useAppName from "../../../../components/hooks/useAppName";
import FormSubmissionConfigTable from "./formSubmissionConfigTable";
import generalNotification from "../../../../lib/notifications/general";
import CheckboxSlider from "../../../../components/inputs/checkboxSlider";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import updateSiteWidgetStatus from "../../../../actions/siteWidgets/updateSiteWidgetStatus";

const FormSubmissionConfig = ({
  auth,
  online,
  mutate,
  enabled,
  canEdit,
  openToastr,
  siteWidgetId,
  siteWidgetUrl,
  currentSlideOut,
  setSlideOutData,
  setCurrentSlideOut,
  updateSiteWidgetStatus
}) => {
  const appName = useAppName();

  const selectedConfigId = useRef();

  const [updating, setUpdating] = useState(false);

  const updateStatus = useCallback(
    (params) => {
      setUpdating(true);

      dispatchOtherReplay(updateStatus, params);

      updateSiteWidgetStatus(params)
        .then((response) => {
          mutate(response);
          openToastr(
            generalNotification({
              resource: "site-widgets",
              notificationText: `Form submission has been ${enabled ? "disabled" : "enabled"}`
            })
          );
        })
        .finally(() => setUpdating(false));
    },
    [enabled, mutate, openToastr, updateSiteWidgetStatus]
  );

  const onChangeStatus = useCallback(() => {
    const params = {
      id: siteWidgetId,
      form_submission_enabled: !enabled
    };
    updateStatus(params);
  }, [enabled, siteWidgetId, updateStatus]);

  const openFormSubmissionConfigSlideout = useCallback(
    (type) => {
      if (type !== "edit") selectedConfigId.current = null;
      setCurrentSlideOut("formSubmissionConfig");
    },
    [setCurrentSlideOut]
  );

  const isEnabled = (enable) => (enable ? "Disable" : "Enable");

  return (
    <div className="team-settings-wrapper">
      <div className="settings-tab-container">
        <div className="settings-tab-inner">
          <div className="settings-tab-inner-flex">
            <div className="settings-tab-wrapper">
              <section className="table-options-wrapper">
                <div className="table-options-group level has-text">
                  <div className="level-left filters-section has-text">
                    <div className="level-item">
                      <p className="filter-text">
                        Supercharge your web forms (contact us, customer feedback, email list capture, etc) with the
                        Distrobird widget, track all completions in near real-time
                      </p>
                    </div>
                  </div>
                </div>
                <br />
                <br />
                <div className="level">
                  <div className="level-left">
                    <div className="level-item">
                      <div className="toggle-block is-marginless">
                        <CheckboxSlider
                          className="check"
                          checked={enabled}
                          disabled={updating}
                          onChange={onChangeStatus}
                        />
                        <label htmlFor="widget-feature-toggle-2" className="toggle-text">
                          &nbsp;<b>Disable form submission</b>
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="level-right">
                    <div className="level-item">
                      <button
                        type="button"
                        disabled={!enabled}
                        className="button is-outlined is-rounded"
                        onClick={openFormSubmissionConfigSlideout}
                      >
                        <span className="icon is-small">
                          <i className="fas fa-plus" />
                        </span>
                        <span>Add new</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {enabled && (
            <FormSubmissionConfigTable
              auth={auth}
              online={online}
              canEdit={canEdit}
              siteWidgetId={siteWidgetId}
              siteWidgetUrl={siteWidgetUrl}
              currentSlideOut={currentSlideOut}
              setSlideOutData={setSlideOutData}
              selectedConfigId={selectedConfigId}
              setCurrentSlideOut={setCurrentSlideOut}
            />
          )}
        </div>
      </div>
    </div>
  );
};

{
  /* {canEdit && ( */
}

{
  /* )} */
}

FormSubmissionConfig.defaultProps = {
  enabled: false,
  mutate: undefined,
  siteWidgetId: undefined,
  siteWidgetUrl: undefined
};

FormSubmissionConfig.propTypes = {
  mutate: PropTypes.func,
  enabled: PropTypes.bool,
  siteWidgetId: PropTypes.string,
  siteWidgetUrl: PropTypes.string,
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  setSlideOutData: PropTypes.func.isRequired,
  currentSlideOut: PropTypes.string.isRequired,
  setCurrentSlideOut: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateSiteWidgetStatus: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  updateSiteWidgetStatus
})(FormSubmissionConfig);
