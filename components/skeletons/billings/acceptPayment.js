import Skeleton from "react-loading-skeleton";

const acceptPayment = () => {
  return (
    <div className="empty-state-wrapper">
      <div className="empty-state-stripe">
        <p className="stripe-text">
          <Skeleton width={260} height={10} />
          <Skeleton width={240} height={10} />
          <Skeleton width={220} height={10} />
        </p>
        <div className="stripe-img">
          <Skeleton circle width={55} height={55} />
        </div>
      </div>
      <div className="stripe-img">
        <Skeleton height={35} />
      </div>
    </div>
  );
};

export default acceptPayment;
