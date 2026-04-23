import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useCallback } from "react";

import TemplateFormComponent from "./formComponent";
import { destroyFile } from "../../actions/templates";
import { dispatchOtherReplay } from "../../lib/object";
import EDITOR_TYPE from "../../components/editor/config";
import FooterComponent from "../../components/editor/footer/editModal";

const EditModal = ({
  auth,
  online,
  onClose,
  template,
  destroyFile,
  onTemplateEdit
}) => {
  const initialValues = useRef({
    body: template.attributes.body,
    name: template.attributes.name,
    subject: template.attributes.subject
  });

  const editorType = useRef(EDITOR_TYPE[template.attributes.template_type]);

  const onExistingFileRemove = useCallback(
    (attachmentId) => {
      if (!online) return undefined;

      dispatchOtherReplay(onExistingFileRemove, attachmentId);
      return destroyFile(attachmentId)
        .then(() => {
          const newTemplate = {
            ...template,
            attributes: { ...template.attributes }
          };
          newTemplate.attributes.files_data = template.attributes.files_data.filter(
            (item) => item.id !== attachmentId
          );
          onTemplateEdit({ template: { [template.id]: newTemplate } });
        })
        .catch();
    },
    [destroyFile, onTemplateEdit, online, template]
  );

  const renderDropUp = useCallback(
    () => <FooterComponent editorType={editorType} />,
    []
  );

  return (
    <TemplateFormComponent
      auth={auth}
      title="Edit"
      online={online}
      onCloseModal={onClose}
      templateId={template.id}
      updateState={onTemplateEdit}
      footerComponent={renderDropUp}
      editorType={editorType.current.value}
      initialValues={initialValues.current}
      onExistingFileRemove={onExistingFileRemove}
      existingFiles={template.attributes.files_data}
      templateFolderId={template.attributes.template_folder_id}
    />
  );
};

EditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  destroyFile: PropTypes.func.isRequired,
  onTemplateEdit: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  template: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { destroyFile })(EditModal);
