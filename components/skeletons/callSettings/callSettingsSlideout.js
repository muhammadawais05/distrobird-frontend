import PropTypes from "prop-types";
import { Fragment } from "react";
import Skeleton from "react-loading-skeleton";

import Image from "../../image";
import rightImage from "../../../public/images/right.png";

const CallSettingsSlideout = ({ closeCallSettingsSlideOut }) => {
  return (
    <>
      <header className="slideout-header level">
        <div className="level-left">
          <div className="level-item tasks-title">
            <Skeleton width={260} height={10} />
          </div>
        </div>
        <div className="level-right header-action">
          <div className="close-button" onClick={closeCallSettingsSlideOut} />
        </div>
      </header>
      <section className="form-section-nav">
        {[0, 1, 2, 3].map((idx) => (
          <Fragment key={`skeleton-${idx}`}>
            <div className="section-title-group">
              <div>
                <Skeleton width={100} height={10} />
              </div>
            </div>
            <div className="seperator-wrapper">
              <Image width={12} alt="nav seperator icon" className="seperator active" src={rightImage} />
            </div>
          </Fragment>
        ))}
      </section>
      <section className="form-body">
        <div className="unlink-template-notification all-round">
          <div className="unlink-msg-wrapper">
            <p>
              <Skeleton width={490} height={20} />
            </p>
          </div>
        </div>
        <div className="input-group">
          <label className="input-label section-label">
            <div className="label-text">
              <Skeleton width={150} height={10} />
            </div>
          </label>
          <p className="input-info-text">
            <Skeleton width={500} height={10} />
          </p>
          <div className="input-sub-group">
            <div className="input-group">
              <label className="input-label">
                <span className="label-text">
                  <Skeleton width={150} height={10} />
                </span>
              </label>
              <Skeleton height={25} />
            </div>
            <div className="input-sub-group">
              <div className="custom-fields-wrapper input-sub-group">
                <div className="input-sub-group-child">
                  <label className="input-label">
                    <span className="label-text">
                      <Skeleton width={150} height={10} />
                    </span>
                  </label>
                  <Skeleton height={60} />
                </div>
                <div className="input-sub-group-child">
                  <label className="input-label">
                    <span className="label-text">
                      <Skeleton width={150} height={10} />
                    </span>
                  </label>
                  <Skeleton height={25} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr className="settings-divider" />
        <div className="input-group">
          <label className="input-label section-label">
            <div className="label-text">
              <Skeleton width={150} height={10} />
            </div>
          </label>
          <p className="input-info-text">
            <Skeleton width={300} height={10} />
          </p>
          <div className="radio-button-group y-axis">
            <div className="radio-button-wrapper">
              <Skeleton width={150} height={10} />
            </div>
            <div className="radio-button-wrapper">
              <Skeleton width={200} height={10} />
            </div>
            <div className="radio-button-wrapper">
              <Skeleton width={250} height={10} />
            </div>
            <div className="radio-button-wrapper">
              <Skeleton width={300} height={10} />
            </div>
            <div className="radio-button-wrapper">
              <Skeleton width={350} height={10} />
            </div>
            <div className="radio-button-wrapper">
              <Skeleton width={400} height={10} />
            </div>
          </div>
        </div>
        <hr className="settings-divider" />
        <div className="input-group">
          <label className="input-label section-label">
            <div className="label-text">
              <Skeleton width={150} height={10} />
            </div>
          </label>
          <p className="input-info-text">
            <Skeleton width={300} height={10} />
          </p>
          <div className="radio-button-group y-axis">
            <div className="radio-button-wrapper">
              <Skeleton width={150} height={10} />
            </div>
            <div className="radio-button-wrapper">
              <Skeleton width={200} height={10} />
            </div>
            <div className="radio-button-wrapper">
              <Skeleton width={250} height={10} />
            </div>
            <div className="radio-button-wrapper">
              <Skeleton width={300} height={10} />
            </div>
            <div className="radio-button-wrapper">
              <Skeleton width={350} height={10} />
            </div>
            <div className="radio-button-wrapper">
              <Skeleton width={400} height={10} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

CallSettingsSlideout.propTypes = {
  closeCallSettingsSlideOut: PropTypes.func.isRequired
};

export default CallSettingsSlideout;
