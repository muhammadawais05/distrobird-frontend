import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Modals from "./modals";
import TemplatesTable from "./table";
import TemplatesFilter from "./filter";
import getPath from "../../config/url";
import TemplateActionsBar from "./actionsBar";
import TemplatesCtaDropdown from "./ctaDropdown";
import withCheckboxes from "../hocs/withCheckboxes";
import updatePrompt from "../../actions/prompt/updatePrompt";
import generalNotification from "../../lib/notifications/general";
import { templatPermissions } from "../../lib/resourceUtil/templates";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { useTemplatesDispatchContext } from "../../components/contexts/templates";
import { headerHeight, filterBaseHeight, dispatchOtherReplay } from "../../lib/object";
import updateOrganizationStat from "../../actions/reports/organizationStats/updateOrganizationStat";
import { updateStatus, getTemplates, moveTemplates, sendTemplateTest } from "../../actions/templates";

const TemplatesList = ({
  auth,
  online,
  selectAll,
  openToastr,
  updateStatus,
  updatePrompt,
  checkedItems,
  getTemplates,
  moveTemplates,
  getCheckedIds,
  templateFolder,
  resetCheckboxes,
  handleSelectAll,
  templateFolderId,
  organizationStat,
  canReadTemplates,
  sendTemplateTest,
  removeCheckedIds,
  handleCheckBoxChange,
  updateOrganizationStat,
  triggerEditTemplateFolder,
  triggerDeleteTemplateFolder,
  triggerCreateTemplateFolder
}) => {
  const templatesDispatch = useTemplatesDispatchContext();

  const filterBoxRef = useRef();
  const onTemplateAdd = useRef();
  const onClearSwrPages = useRef();
  const onTemplateDelete = useRef();
  const selectedTemplateId = useRef();

  const [indexData, setIndexData] = useState({});
  const [showEditModal, setShowEditModal] = useState(false);
  const [showMoveModal, setShowMoveModal] = useState(false);
  const [showCloneModal, setShowCloneModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAddTagsModal, setShowAddTagsModal] = useState(false);
  const [showSendTestModal, setShowSendTestModal] = useState(false);
  const [showEditTagsModal, setShowEditTagsModal] = useState(false);
  const [filterHeight, setFilterHeight] = useState(headerHeight + filterBaseHeight);

  const [filters, setFilters] = useState({});

  const params = useMemo(() => {
    if (templateFolderId) {
      return {
        type: "for_template_folder",
        template_folder_id: templateFolderId
      };
    }
    return {};
  }, [templateFolderId]);

  const baseUrl = useMemo(() => {
    if (canReadTemplates && auth.organization?.id && templateFolderId !== null) {
      return getPath("templatesPath", {
        organization_id: auth.organization.id
      }).route;
    }
    return "";
  }, [auth.organization?.id, canReadTemplates, templateFolderId]);

  const setActionCallbacks = useCallback(
    ({ onAdd, onDelete, clearSwrPages }) => {
      onTemplateAdd.current = onAdd;
      onTemplateDelete.current = onDelete;
      onClearSwrPages.current = clearSwrPages;
    },
    [onTemplateAdd]
  );

  const updateFilters = useCallback(
    (data) => {
      setFilterHeight(headerHeight + filterBoxRef.current.offsetHeight);
      if (data.params && data.validFilters) {
        onClearSwrPages.current(baseUrl.current, data.params);
        setFilters(data.params);
      }
    },
    [baseUrl]
  );

  const closePrompt = useCallback(() => updatePrompt({ open: false }), [updatePrompt]);

  const {
    canEditTemplate,
    canMoveTemplate,
    canDeleteTemplate,
    canCreateTemplate,
    canEditTemplateFolder,
    canCreateTemplateFolder,
    canDeleteTemplateFolder
  } = useMemo(() => templatPermissions(auth), [auth]);

  const closeSendTestModal = useCallback(() => {
    selectedTemplateId.current = undefined;
    setShowSendTestModal(false);
  }, []);

  const closeEditModal = useCallback(() => {
    selectedTemplateId.current = undefined;
    setShowEditModal(false);
  }, []);

  const closeMoveModal = useCallback(() => {
    selectedTemplateId.current = undefined;
    setShowMoveModal(false);
  }, []);

  const closeCloneModal = useCallback(() => {
    selectedTemplateId.current = undefined;
    setShowCloneModal(false);
  }, []);

  const closeCreateModal = useCallback(() => {
    selectedTemplateId.current = undefined;
    setShowCreateModal(false);
  }, []);

  const closeAddTagsModal = useCallback(() => {
    setShowAddTagsModal(false);
  }, []);

  const closeEditTagsModal = useCallback(() => {
    selectedTemplateId.current = undefined;
    setShowEditTagsModal(false);
  }, []);

  useEffect(() => {
    if (!canEditTemplate && showEditModal) closeEditModal();
    if (!canMoveTemplate && showMoveModal) closeMoveModal();
    if (!canCreateTemplate && showCloneModal) closeCreateModal();
    if (!canCreateTemplate && showCreateModal) closeCreateModal();
    if (!canEditTemplate && showAddTagsModal) closeAddTagsModal();
    if (!canEditTemplate && showEditTagsModal) closeEditTagsModal();
    if (!canReadTemplates && showSendTestModal) closeSendTestModal();
  }, [
    showEditModal,
    showMoveModal,
    showCloneModal,
    closeMoveModal,
    closeEditModal,
    showCreateModal,
    canEditTemplate,
    canMoveTemplate,
    closeCreateModal,
    canReadTemplates,
    showAddTagsModal,
    closeAddTagsModal,
    showEditTagsModal,
    showSendTestModal,
    canCreateTemplate,
    closeEditTagsModal,
    closeSendTestModal
  ]);

  const afterRemoveTemplates = useCallback(
    (ids, res, permanent = false) => {
      onTemplateDelete.current(ids);
      if (ids.length > 1) {
        resetCheckboxes();
      } else {
        removeCheckedIds(ids);
      }
      openToastr(
        generalNotification({
          resource: "templates",
          notificationText: `Templates ${permanent ? "deleted" : "removed"} successfully`
        })
      );
      if (res?.template_folder) templatesDispatch({ payload: res, type: "UPDATE" });
    },
    [openToastr, templatesDispatch, resetCheckboxes, removeCheckedIds]
  );

  const afterCreateTemplate = useCallback(
    (res) => {
      onTemplateAdd.current(res);
      if (res?.template_folder) templatesDispatch({ payload: res, type: "UPDATE" });
    },
    [templatesDispatch]
  );

  const afterEditTemplate = useCallback((res) => {
    onTemplateAdd.current(res);
  }, []);

  const afterMoveTemplates = useCallback(
    (response) => {
      if (templateFolderId) {
        resetCheckboxes();
        const ids = Object.keys(response.template);
        onTemplateDelete.current(ids);
      } else {
        onTemplateAdd.current(response);
      }
    },
    [resetCheckboxes, templateFolderId]
  );

  const deleteTemplates = useCallback(() => {
    if (!online) return undefined;

    const data = {
      status: "archived",
      ids: selectedTemplateId.current ? [selectedTemplateId.current] : getCheckedIds()
    };

    dispatchOtherReplay(deleteTemplates);

    return updateStatus(data)
      .then((res) => {
        updateOrganizationStat(Object.values(res.organization_stat)[0].attributes);
        afterRemoveTemplates(data.ids, res, true);
        selectedTemplateId.current = undefined;
        closePrompt();
      })
      .catch((error) => error);
  }, [online, closePrompt, updateStatus, getCheckedIds, afterRemoveTemplates, updateOrganizationStat]);

  const removeTemplates = useCallback(() => {
    if (!online) return undefined;

    const data = {
      ids: getCheckedIds(),
      template_folder_id: null
    };

    dispatchOtherReplay(removeTemplates, data);

    return moveTemplates(data)
      .then((res) => {
        afterRemoveTemplates(data.ids, res);
        closePrompt();
      })
      .catch((error) => error);
  }, [afterRemoveTemplates, closePrompt, getCheckedIds, moveTemplates, online]);

  const sendTestMessage = useCallback(
    (values) => {
      const data = {
        number_id: values.number_id,
        id: selectedTemplateId.current,
        email_inbox_assignable_id: values.email_inbox_assignable_id
      };
      data.channels = (values.emails || values.phone_numbers).map((item) => item.name);
      return sendTemplateTest(data)
        .then(closeSendTestModal)
        .catch((error) => error);
    },
    [closeSendTestModal, sendTemplateTest]
  );

  const triggerSendTest = useCallback((id) => {
    selectedTemplateId.current = id;
    setShowSendTestModal(true);
  }, []);

  const triggerDeleteTemplate = useCallback(
    (id) => {
      selectedTemplateId.current = id;
      let headerText = "Delete templates";
      let message = "Are you sure you want to delete the selected templates";
      if (selectedTemplateId.current) {
        const template = indexData.template[selectedTemplateId.current];
        headerText = "Delete template";
        message = `Are you sure you want to delete ${template.attributes.name}`;
      }

      updatePrompt({
        message,
        headerText,
        open: true,
        callback: deleteTemplates,
        disableWith: online ? undefined : "Yes"
      });
    },
    [indexData.template, online, updatePrompt, deleteTemplates]
  );

  const triggerRemoveTemplate = useCallback(() => {
    updatePrompt({
      open: true,
      headerText: "Remove templates",
      disableWith: online ? undefined : "Yes",
      message: "Are you sure you want to remove the selected templates",
      callback: deleteTemplates
    });
  }, [deleteTemplates, online, updatePrompt]);

  const triggerAddTags = useCallback(() => {
    setShowAddTagsModal(true);
  }, []);

  const triggerEditTags = useCallback((id) => {
    selectedTemplateId.current = id;
    setShowEditTagsModal(true);
  }, []);

  const triggerMoveTemplate = useCallback((id) => {
    selectedTemplateId.current = id;
    setShowMoveModal(true);
  }, []);

  const triggerEditTemplate = useCallback((id) => {
    selectedTemplateId.current = id;
    setShowEditModal(true);
  }, []);

  const triggerCreateTemplate = useCallback((id) => {
    selectedTemplateId.current = id;
    return id ? setShowCloneModal(true) : setShowCreateModal(true);
  }, []);

  const filtersWithParams = useMemo(() => ({ ...filters, ...params }), [params, filters]);

  return (
    <>
      <Modals
        auth={auth}
        online={online}
        indexData={indexData}
        onTemplateAdd={onTemplateAdd}
        showEditModal={showEditModal}
        getCheckedIds={getCheckedIds}
        showMoveModal={showMoveModal}
        closeEditModal={closeEditModal}
        closeMoveModal={closeMoveModal}
        showCloneModal={showCloneModal}
        showCreateModal={showCreateModal}
        closeCloneModal={closeCloneModal}
        sendTestMessage={sendTestMessage}
        showAddTagsModal={showAddTagsModal}
        closeCreateModal={closeCreateModal}
        templateFolderId={templateFolderId}
        organizationStat={organizationStat}
        closeAddTagsModal={closeAddTagsModal}
        afterEditTemplate={afterEditTemplate}
        showSendTestModal={showSendTestModal}
        showEditTagsModal={showEditTagsModal}
        closeEditTagsModal={closeEditTagsModal}
        closeSendTestModal={closeSendTestModal}
        afterMoveTemplates={afterMoveTemplates}
        selectedTemplateId={selectedTemplateId}
        afterCreateTemplate={afterCreateTemplate}
      />
      <TemplatesCtaDropdown
        auth={auth}
        templateFolder={templateFolder}
        templateFolderId={templateFolderId}
        canCreateTemplate={canCreateTemplate}
        canEditTemplateFolder={canEditTemplateFolder}
        triggerCreateTemplate={triggerCreateTemplate}
        canCreateTemplateFolder={canCreateTemplateFolder}
        canDeleteTemplateFolder={canDeleteTemplateFolder}
        triggerEditTemplateFolder={triggerEditTemplateFolder}
        triggerCreateTemplateFolder={triggerCreateTemplateFolder}
        triggerDeleteTemplateFolder={triggerDeleteTemplateFolder}
      />
      <section className="dashboard-body">
        <section className="tab-content-wrapper is-opened">
          <TemplatesFilter
            auth={auth}
            online={online}
            filterBoxRef={filterBoxRef}
            updateFilters={updateFilters}
            page={templateFolderId ? "template_folder_show_page" : "templates_index_page"}
          />
          <TemplatesTable
            auth={auth}
            online={online}
            baseUrl={baseUrl}
            height={filterHeight}
            selectAll={selectAll}
            fetcher={getTemplates}
            params={filtersWithParams}
            checkedItems={checkedItems}
            setIndexData={setIndexData}
            triggerEditTags={triggerEditTags}
            triggerSendTest={triggerSendTest}
            handleSelectAll={handleSelectAll}
            setCallbacks={setActionCallbacks}
            canEditTemplate={canEditTemplate}
            canMoveTemplate={canMoveTemplate}
            templateFolderid={templateFolderId}
            canCreateTemplate={canCreateTemplate}
            canDeleteTemplate={canDeleteTemplate}
            triggerMoveTemplate={triggerMoveTemplate}
            triggerEditTemplate={triggerEditTemplate}
            handleCheckBoxChange={handleCheckBoxChange}
            triggerCreateTemplate={triggerCreateTemplate}
            triggerDeleteTemplate={triggerDeleteTemplate}
          />
        </section>
      </section>
      {checkedItems.size > 0 && (
        <TemplateActionsBar
          triggerAddTags={triggerAddTags}
          canEditTemplate={canEditTemplate}
          canMoveTemplate={canMoveTemplate}
          templateFolderId={templateFolderId}
          canDeleteTemplate={canDeleteTemplate}
          selectedItemsCount={checkedItems.size}
          triggerMoveTemplate={triggerMoveTemplate}
          triggerRemoveTemplate={triggerRemoveTemplate}
          triggerDeleteTemplate={triggerDeleteTemplate}
          templatesCount={
            templateFolderId ? templateFolder?.attributes.templates_count : organizationStat.templates_count
          }
        />
      )}
    </>
  );
};

TemplatesList.defaultProps = {
  templateFolder: undefined,
  templateFolderId: undefined,
  triggerEditTemplateFolder: undefined,
  triggerDeleteTemplateFolder: undefined,
  triggerCreateTemplateFolder: undefined
};

TemplatesList.propTypes = {
  online: PropTypes.bool.isRequired,
  templateFolderId: PropTypes.string,
  selectAll: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updateStatus: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getTemplates: PropTypes.func.isRequired,
  moveTemplates: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  triggerEditTemplateFolder: PropTypes.func,
  resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  removeCheckedIds: PropTypes.func.isRequired,
  sendTemplateTest: PropTypes.func.isRequired,
  triggerDeleteTemplateFolder: PropTypes.func,
  triggerCreateTemplateFolder: PropTypes.func,
  canReadTemplates: PropTypes.bool.isRequired,
  templateFolder: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(
  connect(null, {
    openToastr,
    updateStatus,
    updatePrompt,
    getTemplates,
    moveTemplates,
    sendTemplateTest,
    updateOrganizationStat
  })(TemplatesList)
);
