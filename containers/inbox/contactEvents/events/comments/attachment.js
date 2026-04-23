import PropTypes from "prop-types";
import { useDispatch } from "react-redux";

import Image from "../../../../../components/image";
import { dispatchOtherReplay } from "../../../../../lib/object";
import destroyFile from "../../../../../actions/comments/destroyFile";
import useDownloadLink from "../../../../../components/hooks/useDownloadLink";
import deleteCommentImage from "../../../../../public/images/delete-comment.svg";
import downloadCloudImage from "../../../../../public/images/download-cloud.svg";

const Attachment = ({ file, online, comment, afterAddComment }) => {
  const dispatch = useDispatch();

  const { renderDownloadLink } = useDownloadLink();

  const onExistingFileRemove = () => {
    if (!online) return undefined;

    dispatchOtherReplay(onExistingFileRemove);
    return dispatch(destroyFile(file.id))
      .then(() => {
        const newComment = {
          ...comment,
          attributes: { ...comment.attributes }
        };
        newComment.attributes.files_data = comment.attributes.files_data.filter((item) => item.id !== file.id);
        afterAddComment({ comment: { [comment.id]: newComment } });
      })
      .catch();
  };

  return (
    <div className="comment-block has-attachment">
      <div className="comment-bubble has-attachment">
        {/* <div className="comment-bubble-top">
            <h6 className="comment-author-name">
              <b>Mark Swiss</b>
            </h6>
          </div> */}
        <img width="320" alt="comment" src={file.url} className="image-attachment" />
      </div>
      <p className="comment-date-time">{file.name}</p>
      <div className="comment-actions-wrapper">
        <div className="comment-action">
          {renderDownloadLink({
            href: file.url,
            children: (
              <Image alt="download attachment icon" src={downloadCloudImage} className="comment-action-icon download" />
            )
          })}
        </div>
        <div className="comment-action" onClick={onExistingFileRemove}>
          <Image alt="delete comment icon" className="comment-action-icon" src={deleteCommentImage} />
        </div>
      </div>
    </div>
  );
};

Attachment.propTypes = {
  online: PropTypes.bool.isRequired,
  afterAddComment: PropTypes.func.isRequired,
  file: PropTypes.instanceOf(Object).isRequired,
  comment: PropTypes.instanceOf(Object).isRequired
};

export default Attachment;
