import React from "react";
import Skeleton from "react-loading-skeleton";

import Image from "../../image";
import imageIconImage from "../../../public/images/image-icon.svg";

const AttachmentsSkeleton = () => {
  return (
    <section className="attachment-block">
      <h6 className="attachment-author">
        <Skeleton width={290} />
      </h6>
      <div className="attachment-card">
        <div className="attachment-preview" />
        <div className="attachment-details">
          <div className="attachment-info">
            <div className="attachment-icon">
              <Image src={imageIconImage} alt="icon" />
            </div>
            <div className="attachment-name">
              <p>
                <Skeleton width={180} />
              </p>
            </div>
          </div>
          <p className="attachment-size-date">
            <Skeleton width={197} />
          </p>
        </div>
      </div>
      <div className="attachment-card">
        <div className="attachment-preview" />
        <div className="attachment-details">
          <div className="attachment-info">
            <div className="attachment-icon">
              <Image src={imageIconImage} alt="icon" />
            </div>
            <div className="attachment-name">
              <p>
                <Skeleton width={180} />
              </p>
            </div>
          </div>
          <p className="attachment-size-date">
            <Skeleton width={197} />
          </p>
        </div>
      </div>
      <div className="attachment-card">
        <div className="attachment-preview" />
        <div className="attachment-details">
          <div className="attachment-info">
            <div className="attachment-icon">
              <Image src={imageIconImage} alt="icon" />
            </div>
            <div className="attachment-name">
              <p>
                <Skeleton width={180} />
              </p>
            </div>
          </div>
          <p className="attachment-size-date">
            <Skeleton width={197} />
          </p>
        </div>
      </div>
    </section>
  );
};

export default AttachmentsSkeleton;
