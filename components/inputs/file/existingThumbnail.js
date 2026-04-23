import PropTypes from "prop-types";

const ExistingFileThumbnail = ({ file, removeExistingFile }) => {
  const isImage = file.type?.includes("image");
  return (
    <div title={file.name} className="import-preview-block is-existing">
      <div
        className={`import-preview-img${isImage ? "" : " not-pic"}`}
        style={isImage ? { backgroundImage: `url(${file.url})` } : {}}
      />
      <p className="preview-file-name">{file.name}</p>
      <i
        className="fas fa-times delete-block-icon"
        onClick={() => removeExistingFile?.(file.id, file.blob_id)}
      />
    </div>
  );
};

ExistingFileThumbnail.defaultProps = {
  removeExistingFile: undefined
};

ExistingFileThumbnail.propTypes = {
  removeExistingFile: PropTypes.func,
  file: PropTypes.instanceOf(Object).isRequired
};

export default ExistingFileThumbnail;
