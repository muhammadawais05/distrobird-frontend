import Skeleton from "react-loading-skeleton";

import useAppName from "../../hooks/useAppName";

const GuideInfo = () => {
  const appName = useAppName();

  return (
    <div className="guide-info-wrapper">
      <h6 className="guide-body-header">
        <b>
          <Skeleton height={14} width={100} />
        </b>
      </h6>
      <h5 className="guide-body-subheader">
        <Skeleton height={14} width={300} />
      </h5>
      <div className="trial-rewards-wrapper">
        <Skeleton height={14} width={275} />
        <p className="trial-rewards-label">
          <Skeleton height={14} width={75} />
        </p>
      </div>
      <div className="header-text">
        <b>Watch a full product demo</b>
      </div>
      <p className="video-info">
        See how {`${appName}`} helps your team manage sales, support and customer success communication in one place.
      </p>
      <div className="video-cta-wrapper">
        <button type="button" className="button is-outlined">
          <span className="icon is-small">
            <i className="fas fa-play-circle" aria-hidden="true" />
          </span>
          <span>Watch video</span>
        </button>
        <a>
          <Skeleton height={14} width={50} />
        </a>
      </div>
    </div>
  );
};

export default GuideInfo;
