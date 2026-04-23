import PropTypes from "prop-types";
import { useEffect } from "react";

import DistroModal from "../../../../components/modal";
import CreateModal from "../../../siteWidgets/createModal";

const WidgetModal = ({
  auth,
  online,
  openModal,
  canCreate,
  assignableId,
  assignableType,
  toggleOpenModal
}) => {
  useEffect(() => {
    if (!canCreate && openModal) toggleOpenModal();
  }, [canCreate, openModal, toggleOpenModal]);

  return (
    <DistroModal
      open={openModal}
      closeModal={toggleOpenModal}
      modalClass="assign-number-modal relay-modal"
    >
      <CreateModal
        auth={auth}
        online={online}
        assignableId={assignableId}
        closeModal={toggleOpenModal}
        assignableType={assignableType}
      />
    </DistroModal>
  );
};

WidgetModal.propTypes = {
  online: PropTypes.bool.isRequired,
  canCreate: PropTypes.bool.isRequired,
  openModal: PropTypes.bool.isRequired,
  assignableId: PropTypes.string.isRequired,
  toggleOpenModal: PropTypes.func.isRequired,
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default WidgetModal;
