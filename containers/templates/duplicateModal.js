import PropTypes from "prop-types";
import { useRef, useState, useCallback } from "react";

import TemplateFormComponent from "./formComponent";
import TEMPLATE_EDITOR_TYPE from "../../components/editor/config";
import FooterComponent from "../../components/editor/footer/editModal";

const DuplicateModal = ({ auth, online, template, updateState, organizationStat, toggleDuplicateModal }) => {
  const initialValues = useRef({
    body: template.attributes.body,
    subject: template.attributes.subject
  });

  const editorType = useRef(TEMPLATE_EDITOR_TYPE[template.attributes.template_type]);

  const [duplicatedFiles, setDuplicatedFiles] = useState([...template.attributes.files_data]);

  const handleFileRemove = useCallback((attachmentId) => {
    setDuplicatedFiles((state) => state.filter((item) => item.id !== attachmentId));
  }, []);

  const renderDropUp = useCallback(() => <FooterComponent editorType={editorType} />, []);

  return (
    <TemplateFormComponent
      auth={auth}
      online={online}
      title="Duplicate"
      updateState={updateState}
      footerComponent={renderDropUp}
      existingFiles={duplicatedFiles}
      organizationStat={organizationStat}
      onCloseModal={toggleDuplicateModal}
      initialValues={initialValues.current}
      editorType={editorType.current.value}
      onExistingFileRemove={handleFileRemove}
      templateFolderId={template.attributes.template_folder_id}
    />
  );
};

DuplicateModal.defaultProps = {
  template: undefined
};

DuplicateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  updateState: PropTypes.func.isRequired,
  template: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  toggleDuplicateModal: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default DuplicateModal;
