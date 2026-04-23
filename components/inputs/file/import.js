import PropTypes from "prop-types";
import { v4 as uuidv4 } from "uuid";
import { useDropzone } from "react-dropzone";
import { useState, useCallback } from "react";

import Image from "../../image";
import FileThumbnail from "./thumbnail";
import { formatBytes } from "../../../lib/object";
import ExistingFileThumbnail from "./existingThumbnail";
import importGreyImage from "../../../public/images/import-grey.svg";

const RenderDropzoneInput = ({
  input,
  files,
  errors,
  accept,
  online,
  minSize,
  maxSize,
  isMulti,
  onChange,
  zoneName,
  onUpload,
  existingFiles,
  onRemoveNewFile,
  getFileTypeError,
  removeExistingFile
}) => {
  const [newErrors, setNewErrors] = useState([]);

  const { getRootProps, getInputProps } = useDropzone({
    accept,
    minSize,
    maxSize,
    name: zoneName,
    multiple: isMulti,
    onDropAccepted: (acceptedFiles) => {
      const previousFiles = isMulti ? files : [];
      const newFiles = acceptedFiles.map((file) => {
        return {
          file,
          id: uuidv4(),
          preview: file.type.includes("image") ? URL.createObjectURL(file) : null
        };
      });
      if (onChange) onChange(previousFiles, newFiles);
      else input.onChange(previousFiles.concat(newFiles));
      setNewErrors([]);
    },
    // fileRejections contain error type and message but we use a custom approach
    onDropRejected: (fileRejections) => {
      let rejectionErrors = [];

      // check isMulti
      if (!isMulti && fileRejections.length > 1) {
        rejectionErrors.push(<span className="error-item">Please select a single file.</span>);
      } else {
        rejectionErrors = fileRejections.map(({ file, _errors }) => {
          // check file type
          let str = getFileTypeError ? getFileTypeError(file) : "";
          if (str.length)
            return (
              <span className="error-item" key={uuidv4()}>
                {str}
              </span>
            );

          // check size
          if (maxSize && file.size > maxSize) {
            str += `${file.name} (${formatBytes(file.size)}) should not be more than ${formatBytes(maxSize)}.`;
          } else if (file.size < minSize) {
            str += `${file.name} (${formatBytes(file.size)}) should be greater than ${formatBytes(minSize)}.`;
          }
          return (
            <span className="error-item" key={uuidv4()}>
              {str}
            </span>
          );
        });
      }

      setNewErrors(rejectionErrors);
    }
  });

  const removeThumbnail = useCallback(
    (fileIndex) => {
      let removedFile = null;
      const newFiles = files.filter((file, index) => {
        if (index !== fileIndex) return true;

        removedFile = file;
        if (file.preview) window.URL.revokeObjectURL(file.preview);
        return false;
      });
      input.onChange(newFiles);
      if (onRemoveNewFile) onRemoveNewFile(removedFile);
    },
    [files, input, onRemoveNewFile]
  );

  const renderExistingFileThumbnails = () =>
    existingFiles.map((file) => (
      <ExistingFileThumbnail file={file} key={file.id} removeExistingFile={removeExistingFile} />
    ));

  const renderFileThumbnails = () =>
    files.map((file, index) => (
      <FileThumbnail
        file={file}
        key={file.id}
        index={index}
        online={online}
        onUpload={onUpload}
        removeThumbnail={removeThumbnail}
      />
    ));

  const stopPropagation = (e) => e.stopPropagation();

  const showErrors = () => {
    const allErrors = errors.map((file) => {
      if (file.preview) window.URL.revokeObjectURL(file.preview);
      return (
        <span className="error-item" key={file.id}>
          {file.error}
        </span>
      );
    });

    if (newErrors.length) newErrors.forEach((err) => allErrors.push(err));

    return allErrors.length > 0 && <p className="import-error-wrapper">{allErrors}</p>;
  };

  return (
    <div
      {...getRootProps({
        className: `import-item-block is-fullwidth${errors.length || newErrors.length ? " is-danger" : ""}`
      })}
    >
      <input {...getInputProps()} />
      <Image alt="" className="import-item-icon" src={importGreyImage} />
      <p className="import-item-text">Drag &amp; drop file here, Or</p>
      <button className="button is-outlined" type="button">
        Choose a file from your computer
      </button>
      {showErrors()}
      <div
        // Prevent the dropzone from picking up events in this area and opening the file dialog
        onClick={stopPropagation}
        className="import-preview-wrapper"
      >
        {renderFileThumbnails()}
        {renderExistingFileThumbnails()}
      </div>
    </div>
  );
};

RenderDropzoneInput.defaultProps = {
  files: [],
  errors: [],
  accept: {},
  minSize: 1,
  online: false,
  maxSize: null,
  isMulti: false,
  existingFiles: [],
  onUpload: undefined,
  onChange: undefined,
  zoneName: undefined,
  onRemoveNewFile: undefined, // todo this might not be required cos of upload after we update all file selection use cases
  getFileTypeError: undefined,
  removeExistingFile: undefined
};

RenderDropzoneInput.propTypes = {
  online: PropTypes.bool,
  onChange: PropTypes.func, // Required only if you need custom file validation on file select  // todo this might not be needed anymore after we update all file selection use cases
  isMulti: PropTypes.bool,
  onUpload: PropTypes.func,
  minSize: PropTypes.number,
  maxSize: PropTypes.number,
  zoneName: PropTypes.string,
  errors: PropTypes.arrayOf(
    // Required if custom onChange is present
    PropTypes.shape({
      id: PropTypes.number,
      error: PropTypes.string,
      preview: PropTypes.string
    })
  ),
  onRemoveNewFile: PropTypes.func,
  existingFiles: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      url: PropTypes.string,
      name: PropTypes.string,
      type: PropTypes.string
    })
  ),
  getFileTypeError: PropTypes.func, // Required only if you have file type restrictions
  removeExistingFile: PropTypes.func, // Required only if you have existing files
  files: PropTypes.instanceOf(Array),
  accept: PropTypes.instanceOf(Object),
  input: PropTypes.instanceOf(Object).isRequired
};

export default RenderDropzoneInput;
