import PropTypes from "prop-types";

const LinkedTemplate = ({ form, field, editorType, selectedTemplate, setSelectedTemplate }) => {
  // NOTE: Calls don't have files_data. When unlinking, files from template need to be in the format of new files.
  const transformFilesData = () =>
    (selectedTemplate.attributes.files_data || []).map((file) => ({
      file,
      id: file.id,
      progress: 100,
      uploading: false,
      preview: file.url,
      blob_id: file.blob_id
    }));

  const onUnlink = () => {
    const { body, subject } = selectedTemplate.attributes;
    form.change(`${field}.subject`, subject);
    form.change(`${field}.template_id`, undefined);
    form.change(`${field}.files`, transformFilesData());
    setSelectedTemplate(undefined);
    // NOTE: Wait for the field to mount fully before setting the value so char counter can pick up change
    setTimeout(() => form.change(`${field}.body`, body), 0);
  };

  const renderFile = (file) => {
    const isImage = file.type?.includes("image");
    return (
      <div key={file.id} title={file.name} className="import-preview-block is-existing">
        <div
          className={`import-preview-img${isImage ? "" : " not-pic"}`}
          style={isImage ? { backgroundImage: `url(${file.url})` } : {}}
        />
        <p className="preview-file-name">{file.name}</p>
      </div>
    );
  };

  return (
    <div className="input-sub-group template-content-wrapper">
      <div className="unlink-template-notification">
        <div className="unlink-msg-wrapper">
          <p>If you would like to make edits specific to this script, please unlink it.</p>
        </div>
        <button type="button" onClick={onUnlink} className="button is-link">
          Unlink
        </button>
      </div>
      {/* // todo stephen need to provide UI? */}
      {editorType === "email" && (
        <div className="template-subject">
          <span
            dangerouslySetInnerHTML={{
              __html: selectedTemplate.attributes.subject
            }}
          />
        </div>
      )}
      <div
        className="template-body"
        dangerouslySetInnerHTML={{
          __html: selectedTemplate.attributes.body
        }}
      />
      {/* NOTE: Calls don't have files_data */}
      {selectedTemplate.attributes.files_data?.map(renderFile)}
    </div>
  );
};

LinkedTemplate.propTypes = {
  field: PropTypes.string.isRequired,
  editorType: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  setSelectedTemplate: PropTypes.func.isRequired,
  selectedTemplate: PropTypes.instanceOf(Object).isRequired
};

export default LinkedTemplate;
