import PropTypes from "prop-types";
import { useCallback, useState } from "react";

import TemplateFormComponent from "./formComponent";
import Switcher from "../../components/editor/footer/switcher";
import TEMPLATE_EDITOR_TYPE from "../../components/editor/config";

const CreateModal = ({
  auth,
  online,
  updateState,
  toggleModal,
  templateType,
  initialValues,
  templateFolderId,
  organizationStat // todo Faith will remove this
}) => {
  const [editorType, setEditorType] = useState(TEMPLATE_EDITOR_TYPE[templateType]);

  const renderDropUp = useCallback(
    (form) => (
      <div className="level-right">
        <Switcher
          form={form}
          editorType={editorType}
          setEditorType={setEditorType}
          editorTypes={TEMPLATE_EDITOR_TYPE}
        />
      </div>
    ),
    [editorType]
  );

  return (
    <TemplateFormComponent
      auth={auth}
      title="Create"
      online={online}
      updateState={updateState}
      onCloseModal={toggleModal}
      editorType={editorType.value}
      initialValues={initialValues}
      footerComponent={renderDropUp}
      templateFolderId={templateFolderId}
      organizationStat={organizationStat}
    />
  );
};

CreateModal.defaultProps = {
  initialValues: {},
  templateType: "sms",
  updateState: undefined,
  templateFolderId: undefined
};

CreateModal.propTypes = {
  updateState: PropTypes.func,
  templateType: PropTypes.string,
  online: PropTypes.bool.isRequired,
  templateFolderId: PropTypes.string,
  toggleModal: PropTypes.func.isRequired,
  initialValues: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default CreateModal;
