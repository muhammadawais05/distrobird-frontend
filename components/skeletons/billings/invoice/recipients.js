import Skeleton from "react-loading-skeleton";

const recipients = () => {
  return (
    <div className="customer-card input-sub-group">
      <div className="customer-avatar">
        <Skeleton circle width={45} height={45} />
      </div>
      <div className="customer-details">
        <span className="customer_title">
          <Skeleton width={200} height={12} />
        </span>
        <div className="customer-info-wrapper">
          <p className="customer-info">
            <span className="customer-info-desc">
              <Skeleton width={220} height={12} />
            </span>
          </p>
          <p className="customer-info">
            <span className="customer-info-desc">
              <Skeleton width={240} height={12} />
            </span>
          </p>
        </div>
      </div>
      <div className="delete-entry" />
    </div>
  );
};

export default recipients;
