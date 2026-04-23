import PropTypes from "prop-types";

import TagEditModal from "./editModal";
import TagCreateModal from "./createModal";
import DistroModal from "../../../components/modal";

const Actions = ({
  auth,
  data,
  online,
  selectedTagId,
  openEditModal,
  currentTagType,
  afterCreateTag,
  openCreateModal,
  toggleEditModal,
  toggleCreateModal
}) => {
  const renderTagCreateModal = () => (
    <DistroModal
      open={openCreateModal}
      closeModal={toggleCreateModal}
      options={{ blockScroll: false }}
      modalClass="create-number-group-modal relay-modal"
    >
      <TagCreateModal
        auth={auth}
        online={online}
        currentTagType={currentTagType}
        handleCreateTag={afterCreateTag}
        onCloseModal={toggleCreateModal}
      />
    </DistroModal>
  );

  const renderTagEditModal = () => {
    return (
      <DistroModal open={openEditModal} closeModal={toggleEditModal} modalClass="create-number-group-modal relay-modal">
        <TagEditModal
          auth={auth}
          online={online}
          onCloseModal={toggleEditModal}
          handleEditTag={afterCreateTag}
          tag={data?.tag?.[selectedTagId]}
        />
      </DistroModal>
    );
  };

  return (
    <>
      {renderTagEditModal()}
      {renderTagCreateModal()}
    </>
  );
};

Actions.defaultProps = {
  selectedTagId: null
};

Actions.propTypes = {
  selectedTagId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  openEditModal: PropTypes.bool.isRequired,
  afterCreateTag: PropTypes.func.isRequired,
  openCreateModal: PropTypes.bool.isRequired,
  toggleEditModal: PropTypes.func.isRequired,
  currentTagType: PropTypes.string.isRequired,
  toggleCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  data: PropTypes.instanceOf(Object).isRequired
};

export default Actions;
