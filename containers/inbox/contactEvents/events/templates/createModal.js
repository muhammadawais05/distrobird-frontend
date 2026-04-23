import PropTypes from "prop-types";
import { useRef } from "react";

import DistroModal from "../../../../../components/modal";
import TemplateCreateModal from "../../../../templates/createModal";

const CreateModal = ({ body, auth, online, showCreateTemplateModal, toggleCreateTemplateModal }) => {
  const initialValues = useRef({ body });

  return (
    <DistroModal modalClass="relay-modal" open={showCreateTemplateModal} closeModal={toggleCreateTemplateModal}>
      <TemplateCreateModal
        auth={auth}
        online={online}
        initialValues={initialValues.current}
        toggleModal={toggleCreateTemplateModal}
      />
    </DistroModal>
  );
};

CreateModal.defaultProps = {
  body: ""
};

CreateModal.propTypes = {
  body: PropTypes.string,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  showCreateTemplateModal: PropTypes.bool.isRequired,
  toggleCreateTemplateModal: PropTypes.func.isRequired
};

export default CreateModal;
