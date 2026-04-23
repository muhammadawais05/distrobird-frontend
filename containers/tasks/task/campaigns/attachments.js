import PropTypes from "prop-types";
import { useState } from "react";

const Attachments = ({ files, canDelete, onFileRemove }) => {
  const [show, setShow] = useState(false);

  const onToggle = () => setShow((state) => !state);

  const thumbnail = (file) => {
    console.log(file);
    const isImage = file.type?.includes("image");
    return (
      <div
        key={file.id}
        className={`attachment-thumbnail-item${isImage ? "" : " not-pic"}`}
      >
        {canDelete && (
          <div className="close-button" onClick={() => onFileRemove(file.id)} />
        )}
        <figure style={isImage ? { backgroundImage: `url(${file.url})` } : {}}>
          <span />
        </figure>
        <div className="attachment-footer">
          <small>{file.name}</small>
        </div>
      </div>
    );
  };

  return (
    <div className="attachment-blk collapsed">
      <div className="attachment-blk-header" onClick={onToggle}>
        <h3 className="attachment-blk-title">
          Attachments
          <span>{files.length}</span>
        </h3>
        <span className="manual-send-control">
          <i className="fas fa-angle-down" />
        </span>
      </div>
      {show && (
        <div className="attachment-contents">{files.map(thumbnail)}</div>
      )}
    </div>
  );
};

Attachments.propTypes = {
  canDelete: PropTypes.bool.isRequired,
  onFileRemove: PropTypes.func.isRequired,
  files: PropTypes.instanceOf(Array).isRequired
};

export default Attachments;
