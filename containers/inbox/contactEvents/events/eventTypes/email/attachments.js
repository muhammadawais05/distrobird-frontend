import pluralize from "pluralize";
import PropTypes from "prop-types";
import { useState } from "react";

import Image from "../../../../../../components/image";
import { capitalize, formatBytes } from "../../../../../../lib/object";
import useImageInfo from "../../../../../../components/hooks/useImageInfo";
import arrowDownImage from "../../../../../../public/images/arrow-down.svg";
import useDownloadLink from "../../../../../../components/hooks/useDownloadLink";

const Component = ({ files, loading }) => {
  const [isOpened, setIsOpened] = useState(false);

  const { renderDownloadLink } = useDownloadLink();
  const { getPreviewImage, getIcon } = useImageInfo();

  if (loading || !files.length) return null;

  const fileTemplate = (file) => (
    <div className="attachment-block">
      <div className="attachment-preview" style={getPreviewImage(file)} />
      <div className="attachment-info">
        <div className="attachment-icon">
          <Image src={getIcon(file)} alt="icon" />
        </div>
        <div className="attachment-name" title={file.name}>
          <p className="attachment-name">{file.name}</p>
        </div>
        <div className="attachment-size">{formatBytes(file.size, 0)}</div>
        <div className="attachment-download">
          {renderDownloadLink({
            href: file.url,
            children: (
              <div className="download-icon">
                <Image src={arrowDownImage} alt="download" />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="attachment-wrapper">
      <div className="info-header">
        <p onClick={() => setIsOpened(!isOpened)}>
          <b>
            {files.length} {capitalize(pluralize("attachment", files.length))}
            <span className="icon is-small">
              <i className="fas fa-angle-down" aria-hidden="true" />
            </span>
          </b>
        </p>
      </div>
      {isOpened && <div className="attachment-container is-opened">{files.map(fileTemplate)}</div>}
    </div>
  );
};

Component.propTypes = {
  loading: PropTypes.bool.isRequired,
  files: PropTypes.instanceOf(Array).isRequired
};

export default Component;
