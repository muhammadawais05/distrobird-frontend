import Skeleton from "react-loading-skeleton";

const NGPCard = () => {
  return (
    <div className="integration-block-content">
      <div className="integration-logo-wrapper">
        <div className="integration-logo">
          <Skeleton circle width={40} height={40} />
        </div>
      </div>
      <h6 className="integration-name">
        <Skeleton width={80} height={10} />
      </h6>
      <p className="integration-category">
        <Skeleton width={110} height={10} />
      </p>
      <div className="integration-details-link">
        <Skeleton width={110} height={10} />
      </div>
    </div>
  );
};

export default NGPCard;
