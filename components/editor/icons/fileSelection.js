import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useState, useEffect, useCallback } from "react";

import Dropdown from "../../dropdowns/dropdown";
import { doNothing } from "../../../lib/object";
import renderDropzoneInput from "../../inputs/file/import";

const FileSelection = ({
  change,
  online,
  maxSize,
  disabled,
  newFiles,
  setIsValid,
  existingFiles,
  fieldNamePrefix,
  onExistingFileRemove
}) => {
  const count = newFiles.length + existingFiles.length;
  const countClass = count > 0 ? " has-badge" : "";

  const [zoneName] = useState(`${fieldNamePrefix}files`);

  // NOTE: we manage the selected file in this component and sync to form.
  // NOTE: this allows us to run a direct upload workflow
  const [localFiles, setLocalFiles] = useState(() => newFiles);

  const onUpload = useCallback((file) => setLocalFiles((state) => state.map((f) => (f.id === file.id ? file : f))), []);

  const onRemoveNewFile = useCallback((file) => setLocalFiles((state) => state.filter((lf) => file.id !== lf.id)), []);

  useEffect(() => {
    change(zoneName, localFiles);
  }, [change, localFiles, zoneName]);

  // NOTE: reset localFiles if newFiles is emptied like in comments
  useEffect(() => {
    if (!newFiles.length) setLocalFiles((state) => (state.length ? newFiles : state));
  }, [newFiles]);

  useEffect(() => {
    setIsValid(!localFiles.some((f) => f.uploading === true));
  }, [setIsValid, localFiles]);

  const onChange = useCallback((_, newSelectedFiles) => {
    setLocalFiles((state) => state.concat(newSelectedFiles));
  }, []);

  return (
    <div className="dropdown is-up">
      <Dropdown
        disableToggle={disabled}
        Trigger={({ onClick }) => (
          <div onClick={onClick} data-tip="Attach&nbsp;file" className="level-item options-icon-wrapper qtip tip-top">
            <i data-count={count} className={`fas fa-paperclip options-icon${countClass}`} />
          </div>
        )}
        Child={() => (
          <Field
            isMulti
            online={online}
            name={zoneName}
            maxSize={maxSize}
            files={localFiles}
            onChange={onChange}
            onUpload={onUpload}
            zoneName={zoneName}
            existingFiles={existingFiles}
            component={renderDropzoneInput}
            onRemoveNewFile={onRemoveNewFile}
            removeExistingFile={onExistingFileRemove}
          />
        )}
        contentWrapperClassName="dropdown-menu input-attachment is-opened"
      />
    </div>
  );
};

FileSelection.defaultProps = {
  disabled: false,
  existingFiles: [],
  fieldNamePrefix: "",
  onExistingFileRemove: doNothing
};

FileSelection.propTypes = {
  disabled: PropTypes.bool,
  change: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  fieldNamePrefix: PropTypes.string,
  maxSize: PropTypes.number.isRequired,
  onExistingFileRemove: PropTypes.func,
  setIsValid: PropTypes.func.isRequired,
  existingFiles: PropTypes.instanceOf(Array),
  newFiles: PropTypes.instanceOf(Array).isRequired
};

export default FileSelection;
