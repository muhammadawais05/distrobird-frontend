import { useRef, useMemo, useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { withRouter } from "next/router";

import getPath from "../../config/url";
import {
  EDIT_TEMPLATE_FOLDERS,
  READ_TEMPLATE_FOLDERS,
  DELETE_TEMPLATE_FOLDERS
} from "../../config/ability/constants";
import TemplateFolderHeader from "./header";
import TemplateList from "../templates/list";
import DistroModal from "../../components/modal";
import TemplateFolderEditModal from "./editModal";
import { checkMemberCan } from "../common/can/member";
import TemplateFolderDestroyModal from "./destroyModal";
import { useWithSWR } from "../../components/swr/withSWR";
import { showTemplateFolder } from "../../actions/templateFolders";

const TemplateFolderShow = ({
  auth,
  online,
  router: {
    query: { id }
  },
  organizationStat,
  showTemplateFolder
}) => {
  const canReadTemplates = checkMemberCan({
    auth,
    actions: [READ_TEMPLATE_FOLDERS]
  });

  const canEditTemplateFolders = checkMemberCan({
    auth,
    actions: [EDIT_TEMPLATE_FOLDERS]
  });

  const canDeleteTemplateFolders = checkMemberCan({
    auth,
    actions: [DELETE_TEMPLATE_FOLDERS]
  });

  const baseUrl = useMemo(() => {
    if (canReadTemplates && auth.organization?.id && id) {
      return getPath("showTemplateFolderPath", {
        id,
        organization_id: auth.organization.id
      }).route;
    }
    return "";
  }, [auth.organization?.id, canReadTemplates, id]);

  const { data, mutateData } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher: showTemplateFolder
  });

  const [showEditModal, setShowEditModal] = useState(false);
  const [showDestroyModal, setShowDestroyModal] = useState(false);

  const toggleShowEditModal = useCallback(() => {
    setShowEditModal(!showEditModal);
  }, [showEditModal]);

  const toggleShowDestroyModal = useCallback(() => {
    setShowDestroyModal(!showDestroyModal);
  }, [showDestroyModal]);

  useEffect(() => {
    if (showEditModal && !canEditTemplateFolders) toggleShowEditModal();
  }, [canEditTemplateFolders, showEditModal, toggleShowEditModal]);

  useEffect(() => {
    if (showDestroyModal && !canDeleteTemplateFolders) toggleShowDestroyModal();
  }, [canDeleteTemplateFolders, showDestroyModal, toggleShowDestroyModal]);

  const renderEditModal = useCallback(
    () => (
      <DistroModal
        open={showEditModal}
        modalClass="relay-modal"
        closeModal={toggleShowEditModal}
      >
        <TemplateFolderEditModal
          auth={auth}
          online={online}
          updateState={mutateData}
          onCloseModal={toggleShowEditModal}
          selectedFolder={data?.template_folder?.[id]}
        />
      </DistroModal>
    ),
    [
      id,
      auth,
      online,
      mutateData,
      showEditModal,
      toggleShowEditModal,
      data?.template_folder
    ]
  );

  const renderDestroyModal = useCallback(
    () => (
      <DistroModal
        open={showDestroyModal}
        modalClass="relay-modal"
        closeModal={toggleShowDestroyModal}
      >
        <TemplateFolderDestroyModal
          auth={auth}
          online={online}
          onCloseModal={toggleShowDestroyModal}
          selectedFolder={data?.template_folder?.[id]}
        />
      </DistroModal>
    ),
    [
      id,
      auth,
      online,
      showDestroyModal,
      data?.template_folder,
      toggleShowDestroyModal
    ]
  );

  return (
    <>
      {renderEditModal()}
      {renderDestroyModal()}
      <section className="dashboard-wrapper">
        <TemplateFolderHeader
          auth={auth}
          online={online}
          templateFolder={data?.template_folder?.[id]}
        />
        <TemplateList
          auth={auth}
          online={online}
          templateFolderId={id || null}
          canReadTemplates={canReadTemplates}
          organizationStat={organizationStat}
          templateFolder={data?.template_folder?.[id]}
          triggerEditTemplateFolder={toggleShowEditModal}
          triggerDeleteTemplateFolder={toggleShowDestroyModal}
        />
      </section>
    </>
  );
};

TemplateFolderShow.propTypes = {
  online: PropTypes.bool.isRequired,
  showTemplateFolder: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withRouter(
  connect(null, { showTemplateFolder })(TemplateFolderShow)
);
