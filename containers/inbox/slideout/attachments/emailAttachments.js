import React from "react";
import PropTypes from "prop-types";

import Image from "../../../../components/image";
import { formatBytes } from "../../../../lib/object";
import useImageInfo from "../../../../components/hooks/useImageInfo";
import arrowDownImage from "../../../../public/images/arrow-down.svg";
import useDownloadLink from "../../../../components/hooks/useDownloadLink";

const EmailAttachments = ({ email }) => {
  const { renderDownloadLink } = useDownloadLink();
  const { getPreviewImage, getIcon } = useImageInfo();

  return (
    <section className="attachment-block">
      <h6 className="attachment-author">{email.attributes.subject}</h6>
      {email.attributes.attached_files_data.map((file) => {
        return (
          <div key={file.id} className="attachment-card">
            <div className="attachment-preview" style={getPreviewImage(file)} />
            <div className="attachment-details">
              <div className="attachment-info">
                <div className="attachment-icon">
                  <Image src={getIcon(file)} alt="icon" />
                </div>
                <div className="attachment-name">
                  <p>{file.name}</p>
                </div>
                <div className="attachment-download">
                  {renderDownloadLink({
                    href: file.url,
                    children: (
                      <div className="download-icon">
                        <Image src={arrowDownImage} alt="icon" />
                      </div>
                    )
                  })}
                </div>
              </div>
              <p className="attachment-size-date">{formatBytes(file.size, 0)}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
};

EmailAttachments.propTypes = {
  email: PropTypes.instanceOf(Object).isRequired
};

export default EmailAttachments;
