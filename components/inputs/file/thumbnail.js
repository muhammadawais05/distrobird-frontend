import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useEffect, useState, useRef, useCallback } from "react";

import fileChecksum from "../../../lib/checksum";
import uploadToS3 from "../../../actions/amazon/createUpload";
import destroyFile from "../../../actions/uploads/destroyFile";
import getPresignedUrl from "../../../actions/uploads/getPresignedUrl";

const FileThumbnail = ({ file, index, online, onUpload, removeThumbnail }) => {
  const dispatch = useDispatch();

  const isUploadTriggered = useRef();
  const [deleting, setDeleting] = useState(false);

  const sendToS3 = useCallback(
    (headers, blobId, presignedUrl) => {
      const config = {
        headers,
        onUploadProgress: ({ loaded, total }) =>
          onUpload({
            ...file,
            uploading: true,
            progress: Math.floor((loaded * 100) / total)
          })
      };
      onUpload({ ...file, uploading: true });
      dispatch(uploadToS3(presignedUrl, file.file, config))
        .then(() => {
          // NOTE: only attach blob id after we complete upload to s3
          onUpload({
            ...file,
            progress: 100,
            blob_id: blobId,
            uploading: false
          });
        })
        .catch(() => {
          // TODO: show error state for thumbnail
          onUpload({ ...file, progress: 0, uploading: false });
        });
    },
    [dispatch, file, onUpload]
  );

  useEffect(() => {
    if (!file.blob_id && onUpload && online && !isUploadTriggered.current) {
      isUploadTriggered.current = true;
      onUpload({ ...file, progress: 0, uploading: true });

      fileChecksum(file.file).then((checksum) => {
        const { name, size, type } = file.file;
        dispatch(getPresignedUrl({ name, size, type, checksum }))
          .then(({ headers, blob_id: blobId, presigned_url: presignedUrl }) => {
            sendToS3(headers, blobId, presignedUrl);
          })
          .catch();
      });
    }
  }, [onUpload, file, online, sendToS3, dispatch]);

  const onRemoveAttachedFile = () => {
    if (!onUpload) {
      removeThumbnail(index);
    } else if (online && file.blob_id && !deleting) {
      setDeleting(true);
      dispatch(destroyFile(file.blob_id))
        .then(() => {
          removeThumbnail(index);
        })
        .catch(() => {
          setDeleting(false);
        });
    }
  };

  return (
    <div title={file.file.name} className="import-preview-block">
      <div
        className={`import-preview-img ${file.preview ? "" : "not-pic"}`}
        style={file.preview ? { backgroundImage: `url(${file.preview})` } : {}}
      />
      <p className="preview-file-name">{file.file.name}</p>

      <i onClick={onRemoveAttachedFile} className="fas fa-times delete-block-icon" />

      {onUpload && file.progress !== 100 && (
        <div className="progress-bar">
          <div data-size={20} className="progress" style={{ width: `${file.progress || 0}%` }} />
        </div>
      )}
    </div>
  );
};

FileThumbnail.defaultProps = {
  onUpload: undefined
};

FileThumbnail.propTypes = {
  onUpload: PropTypes.func,
  online: PropTypes.bool.isRequired,
  index: PropTypes.number.isRequired,
  removeThumbnail: PropTypes.func.isRequired,
  file: PropTypes.instanceOf(Object).isRequired
};

export default FileThumbnail;
