import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useState, useEffect, useCallback } from "react";

import TableDropdown from "./tableDropdown";
import getPath from "../../../../config/url";
import EmptyState from "../../../../components/empty";
import FormSubmissionConfigSlideout from "./slideout";
import updatePrompt from "../../../../actions/prompt/updatePrompt";
import useWithSwrPages from "../../../../components/swr/withSwrPages";
import { tableRowHeight, dispatchOtherReplay } from "../../../../lib/object";
import GroupedTable from "../../../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../../../components/skeletons/table/regularTable";
import getFormSubmissionConfigs from "../../../../actions/formSubmissionConfigs/getFormSubmissionConfigs";
import destroyFormSubmissionForm from "../../../../actions/formSubmissionForms/destroyFormSubmissionForm";
import destroyFormSubmissionConfig from "../../../../actions/formSubmissionConfigs/destroyFormSubmissionConfig";
import updateFormSubmissionConfigStatus from "../../../../actions/formSubmissionConfigs/updateFormSubmissionConfigStatus";

const extraClasses = ["settings-slideout"];

const FormSubmissionConfigTable = ({
  auth,
  online,
  canEdit,
  updatePrompt,
  siteWidgetId,
  siteWidgetUrl,
  currentSlideOut,
  setSlideOutData,
  selectedConfigId,
  setCurrentSlideOut,
  getFormSubmissionConfigs,
  destroyFormSubmissionForm,
  destroyFormSubmissionConfig,
  updateFormSubmissionConfigStatus
}) => {
  const [updateSlideOut, setUpdateSlideout] = useState(false);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("formSubmissionConfigPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  const siteWidgetParam = useMemo(() => {
    if (!siteWidgetId) return "";

    return { site_widget_id: siteWidgetId };
  }, [siteWidgetId]);

  const fetchOn = useCallback(() => siteWidgetId && auth.organization, [auth.organization, siteWidgetId]);

  const { data, onAdd, onDelete, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    fetchOn,
    params: siteWidgetParam,
    fetcher: getFormSubmissionConfigs,
    resource: "form_submission_config"
  });

  const configIds = useMemo(() => {
    return Object.keys(data?.form_submission_config || {}).reverse();
  }, [data?.form_submission_config]);

  const groupCounts = useMemo(() => {
    return configIds.length ? [configIds.length] : [];
  }, [configIds.length]);

  const setSelectedConfigId = useCallback(
    (configId) => {
      selectedConfigId.current = configId;
    },
    [selectedConfigId]
  );

  const deleteConfig = useCallback(() => {
    if (!online) return;

    dispatchOtherReplay(deleteConfig);

    destroyFormSubmissionConfig(selectedConfigId.current).then(() => {
      onDelete(selectedConfigId.current);
      updatePrompt({ open: false });
      setSelectedConfigId(null);
    });
  }, [destroyFormSubmissionConfig, onDelete, online, selectedConfigId, setSelectedConfigId, updatePrompt]);

  const updateConfigStatus = useCallback(
    (params) => {
      if (!online) return;

      dispatchOtherReplay(updateConfigStatus, params);

      updateFormSubmissionConfigStatus(params).then((response) => {
        onAdd(response);
        updatePrompt({ open: false });
        setSelectedConfigId(null);
      });
    },
    [online, updateFormSubmissionConfigStatus, onAdd, updatePrompt, setSelectedConfigId]
  );

  const changeFormSubmissionConfigStatus = useCallback(() => {
    const configId = selectedConfigId.current;
    const config = data.form_submission_config[configId].attributes;
    const params = { id: configId, enabled: !config.enabled };

    updatePrompt({
      open: true,
      headerText: "Disable configuration",
      disableWith: online ? undefined : "Yes",
      callback: () => updateConfigStatus(params),
      message: `Are you sure you want to disable ${config.page_name || "selected"} configuration?`
    });
  }, [data, online, selectedConfigId, updateConfigStatus, updatePrompt]);

  const closeSlideOut = useCallback(() => setCurrentSlideOut(""), [setCurrentSlideOut]);

  const openFormSubmissionConfigSlideout = useCallback(
    (type) => {
      if (type !== "edit") selectedConfigId.current = null;
      setCurrentSlideOut("formSubmissionConfig");
    },
    [selectedConfigId, setCurrentSlideOut]
  );

  const afterCreate = useCallback(
    (response) => {
      const newConfig = Object.values(response.form_submission_config || {})[0];
      if (newConfig) {
        setSelectedConfigId(newConfig.id);
        setUpdateSlideout(true);
        onAdd(response);
      }
    },
    [onAdd, setSelectedConfigId]
  );

  const handleDeleteFormSubmissionForm = useCallback(
    (id, fields, index) => {
      return destroyFormSubmissionForm(id)
        .then((response) => {
          fields.remove(index);
          afterCreate(response);
        })
        .catch((err) => console.log(err));
    },
    [afterCreate, destroyFormSubmissionForm]
  );

  const getSlideOutData = useCallback(() => {
    const config = data.form_submission_config?.[selectedConfigId.current];

    return {
      extraClasses,
      component: (
        <FormSubmissionConfigSlideout
          auth={auth}
          online={online}
          config={config}
          afterCreate={afterCreate}
          siteWidgetId={siteWidgetId}
          siteWidgetUrl={siteWidgetUrl}
          closeSlideOut={closeSlideOut}
          handleDeleteFormSubmissionForm={handleDeleteFormSubmissionForm}
        />
      )
    };
  }, [
    data,
    auth,
    online,
    afterCreate,
    siteWidgetId,
    siteWidgetUrl,
    closeSlideOut,
    selectedConfigId,
    handleDeleteFormSubmissionForm
  ]);

  useEffect(() => {
    if (currentSlideOut === "formSubmissionConfig") setSlideOutData(getSlideOutData());

    if (updateSlideOut) setUpdateSlideout(false);
  }, [updateSlideOut, currentSlideOut, setSlideOutData, getSlideOutData]);

  const deleteFormSubmissionConfig = useCallback(() => {
    const configId = selectedConfigId.current;
    const config = data.form_submission_config[configId];

    updatePrompt({
      open: true,
      callback: deleteConfig,
      headerText: "Delete configuration",
      disableWith: online ? undefined : "Yes",
      message: `Are you sure you want to delete ${config.attributes.page_name || "selected"} configuration?`
    });
  }, [data, deleteConfig, online, selectedConfigId, updatePrompt]);

  const renderSkeleton = useCallback((rows = 2) => <RegularTableSkeleton rows={rows} columns={5} />, []);

  const renderEmptyState = useCallback(() => <EmptyState type="widget-submission" />, []);

  const renderConfigHeader = useCallback(
    () => (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">Page name</div>
          <div className="table-cell">Forms</div>
          <div className="table-cell">Submissions</div>
          <div className="table-cell">Status</div>
          {canEdit && <div className="table-cell">Actions</div>}
        </div>
      </div>
    ),
    [canEdit]
  );

  const renderConfigRow = useCallback(
    (index) => {
      const config = data.form_submission_config[configIds[index]];
      const { attributes } = config;
      const disabledClass = attributes.enabled ? "" : "disabled";

      return (
        <div key={config.id} className={`table-row ${disabledClass}`}>
          <div className="table-cell">{attributes.page_url_path}</div>
          <div className="table-cell">{attributes.form_submission_forms_count}</div>
          <div className="table-cell">{attributes.form_submissions_count}</div>
          <div className="table-cell">
            <span className="table-label">{attributes.enabled ? "Active" : "Inactive"}</span>
          </div>
          {canEdit && (
            <div className="table-cell has-options">
              <TableDropdown
                id={config.id}
                attributes={attributes}
                setSelectedConfigId={setSelectedConfigId}
                deleteFormSubmissionConfig={deleteFormSubmissionConfig}
                openFormSubmissionConfigSlideout={openFormSubmissionConfigSlideout}
                changeFormSubmissionConfigStatus={changeFormSubmissionConfigStatus}
              />
            </div>
          )}
        </div>
      );
    },
    [
      data,
      canEdit,
      configIds,
      setSelectedConfigId,
      deleteFormSubmissionConfig,
      openFormSubmissionConfigSlideout,
      changeFormSubmissionConfigStatus
    ]
  );

  return (
    <div
      style={{
        height: "30rem",
        display: "flex",
        flexDirection: "column"
      }}
      className="table-wrapper rm-gutter"
    >
      <div className="table no-checkboxes auto-h is-fullwidth">
        <div className="table-body">
          <GroupedTable
            loadMore={loadMore}
            contentIds={configIds}
            loading={isLoadingMore}
            skeleton={renderSkeleton}
            groupCounts={groupCounts}
            isReachingEnd={isReachingEnd}
            fixedItemHeight={tableRowHeight}
            groupContent={renderConfigHeader}
            renderContentRow={renderConfigRow}
            noContentRenderer={renderEmptyState}
          />
        </div>
      </div>
    </div>
  );
};

FormSubmissionConfigTable.propTypes = {
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  siteWidgetId: PropTypes.string.isRequired,
  siteWidgetUrl: PropTypes.string.isRequired,
  setSlideOutData: PropTypes.func.isRequired,
  currentSlideOut: PropTypes.string.isRequired,
  setCurrentSlideOut: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getFormSubmissionConfigs: PropTypes.func.isRequired,
  destroyFormSubmissionForm: PropTypes.func.isRequired,
  destroyFormSubmissionConfig: PropTypes.func.isRequired,
  selectedConfigId: PropTypes.instanceOf(Object).isRequired,
  updateFormSubmissionConfigStatus: PropTypes.func.isRequired
};

export default connect(null, {
  updatePrompt,
  getFormSubmissionConfigs,
  destroyFormSubmissionForm,
  destroyFormSubmissionConfig,
  updateFormSubmissionConfigStatus
})(FormSubmissionConfigTable);
