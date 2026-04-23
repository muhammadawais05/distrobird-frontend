import PropTypes from "prop-types";

import TemplateEditModal from "./editModal";
import TemplatesMoveModal from "./moveModal";
import TemplateCreateModal from "./createModal";
import DistroModal from "../../components/modal";
import SendTestModal from "../common/sendTestModal";
import TemplateDuplicateModal from "./duplicateModal";
import EditTemplateTagsModal from "../templateTags/editModal";
import CreateTemplateTagsModal from "../templateTags/createModal";

const Modals = ({
  auth,
  online,
  indexData,
  onTemplateAdd,
  showEditModal,
  getCheckedIds,
  showMoveModal,
  closeEditModal,
  closeMoveModal,
  showCloneModal,
  showCreateModal,
  closeCloneModal,
  sendTestMessage,
  showAddTagsModal,
  closeCreateModal,
  templateFolderId,
  organizationStat,
  closeAddTagsModal,
  afterEditTemplate,
  showSendTestModal,
  showEditTagsModal,
  closeEditTagsModal,
  closeSendTestModal,
  afterMoveTemplates,
  selectedTemplateId,
  afterCreateTemplate
}) => {
  return (
    <>
      <DistroModal open={showSendTestModal} closeModal={closeSendTestModal}>
        <SendTestModal
          auth={auth}
          online={online}
          onClose={closeSendTestModal}
          sendTestMessage={sendTestMessage}
          type={indexData?.template?.[selectedTemplateId.current]?.attributes?.template_type}
        />
      </DistroModal>
      <DistroModal open={showCloneModal} closeModal={closeCloneModal}>
        <TemplateDuplicateModal
          auth={auth}
          online={online}
          updateState={afterCreateTemplate}
          organizationStat={organizationStat}
          toggleDuplicateModal={closeCloneModal}
          template={indexData?.template?.[selectedTemplateId.current]}
        />
      </DistroModal>
      <DistroModal open={showMoveModal} closeModal={closeMoveModal}>
        <TemplatesMoveModal
          auth={auth}
          online={online}
          onClose={closeMoveModal}
          getCheckedIds={getCheckedIds}
          id={selectedTemplateId.current}
          afterMoveTemplates={afterMoveTemplates}
        />
      </DistroModal>
      <DistroModal open={showEditModal} closeModal={closeEditModal}>
        <TemplateEditModal
          auth={auth}
          online={online}
          onClose={closeEditModal}
          onTemplateEdit={afterEditTemplate}
          template={indexData?.template?.[selectedTemplateId.current]}
        />
      </DistroModal>
      <DistroModal open={showCreateModal} modalClass="relay-modal" closeModal={closeCreateModal}>
        <TemplateCreateModal
          auth={auth}
          online={online}
          toggleModal={closeCreateModal}
          updateState={afterCreateTemplate}
          templateFolderId={templateFolderId}
          organizationStat={organizationStat}
        />
      </DistroModal>
      <DistroModal open={showAddTagsModal} closeModal={closeAddTagsModal} modalClass="create-folder-modal relay-modal">
        <CreateTemplateTagsModal
          auth={auth}
          online={online}
          onClose={closeAddTagsModal}
          getCheckedIds={getCheckedIds}
          updateState={onTemplateAdd.current}
        />
      </DistroModal>
      <DistroModal
        open={showEditTagsModal}
        closeModal={closeEditTagsModal}
        modalClass="create-folder-modal relay-modal"
      >
        <EditTemplateTagsModal
          auth={auth}
          online={online}
          onClose={closeEditTagsModal}
          updateState={onTemplateAdd.current}
          template={indexData?.template?.[selectedTemplateId.current]}
        />
      </DistroModal>
    </>
  );
};

Modals.defaultProps = {
  templateFolderId: undefined
};

Modals.propTypes = {
  online: PropTypes.bool.isRequired,
  templateFolderId: PropTypes.string,
  showEditModal: PropTypes.bool.isRequired,
  showMoveModal: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  closeMoveModal: PropTypes.func.isRequired,
  showCloneModal: PropTypes.bool.isRequired,
  closeEditModal: PropTypes.func.isRequired,
  showCreateModal: PropTypes.bool.isRequired,
  closeCloneModal: PropTypes.func.isRequired,
  sendTestMessage: PropTypes.func.isRequired,
  showAddTagsModal: PropTypes.bool.isRequired,
  closeCreateModal: PropTypes.func.isRequired,
  afterEditTemplate: PropTypes.func.isRequired,
  closeAddTagsModal: PropTypes.func.isRequired,
  showEditTagsModal: PropTypes.bool.isRequired,
  showSendTestModal: PropTypes.bool.isRequired,
  closeEditTagsModal: PropTypes.func.isRequired,
  afterMoveTemplates: PropTypes.func.isRequired,
  closeSendTestModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  afterCreateTemplate: PropTypes.func.isRequired,
  indexData: PropTypes.instanceOf(Object).isRequired,
  onTemplateAdd: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired,
  selectedTemplateId: PropTypes.instanceOf(Object).isRequired
};

export default Modals;
