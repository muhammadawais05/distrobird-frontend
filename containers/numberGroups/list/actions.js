import { useCallback } from "react";
import PropTypes from "prop-types";

import NumberGroupEditModal from "./editModal";
import NumberGroupCreateModal from "./createModal";
import DistroModal from "../../../components/modal";

const Actions = ({
  auth,
  online,
  indexData,
  openEditModal,
  openCreateModal,
  toggleEditModal,
  toggleCreateModal,
  infiniteLoaderRef,
  selectedNumberGroupId,
  updateNumberGroupsState
}) => {
  const renderNumberCreateModal = useCallback(
    () => (
      <DistroModal
        open={openCreateModal}
        closeModal={toggleCreateModal}
        options={{ blockScroll: false }}
        modalClass="create-number-group-modal relay-modal"
      >
        <NumberGroupCreateModal
          auth={auth}
          online={online}
          createWithAssociations
          onCloseModal={toggleCreateModal}
          infiniteLoaderRef={infiniteLoaderRef}
          updateNumberGroupsState={updateNumberGroupsState}
        />
      </DistroModal>
    ),
    [auth, online, openCreateModal, toggleCreateModal, infiniteLoaderRef, updateNumberGroupsState]
  );

  const renderNumberEditModal = useCallback(() => {
    return (
      <DistroModal open={openEditModal} closeModal={toggleEditModal} modalClass="create-number-group-modal relay-modal">
        <NumberGroupEditModal
          auth={auth}
          online={online}
          teams={indexData.team}
          onClose={toggleEditModal}
          members={indexData.member}
          updateNumberGroupsState={updateNumberGroupsState}
          numberGroup={indexData.number_group?.[selectedNumberGroupId]}
        />
      </DistroModal>
    );
  }, [
    auth,
    online,
    openEditModal,
    indexData.team,
    toggleEditModal,
    indexData.member,
    selectedNumberGroupId,
    indexData.number_group,
    updateNumberGroupsState
  ]);

  return (
    <>
      {renderNumberCreateModal()}
      {renderNumberEditModal()}
    </>
  );
};

Actions.defaultProps = {
  selectedNumberGroupId: null,
  infiniteLoaderRef: undefined,
  updateNumberGroupsState: undefined
};

Actions.propTypes = {
  online: PropTypes.bool.isRequired,
  updateNumberGroupsState: PropTypes.func,
  selectedNumberGroupId: PropTypes.string,
  openEditModal: PropTypes.bool.isRequired,
  openCreateModal: PropTypes.bool.isRequired,
  toggleEditModal: PropTypes.func.isRequired,
  toggleCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  infiniteLoaderRef: PropTypes.instanceOf(Object),
  indexData: PropTypes.instanceOf(Object).isRequired
};

export default Actions;
