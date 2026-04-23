import Skeleton from "react-loading-skeleton";

const amount = () => {
  return (
    <section className="amount-total-wrapper">
      <div className="amount-total-top">
        <div className="amount-total-item">
          <Skeleton width={80} height={15} />
          <Skeleton width={120} height={15} />
        </div>
        <div className="amount-total-item">
          <Skeleton width={50} height={15} />
          <Skeleton width={80} height={15} />
        </div>
      </div>
      <div className="amount-total-bottom">
        <div className="amount-total-item">
          <Skeleton width={60} height={15} />
          <Skeleton width={90} height={15} />
        </div>
      </div>
    </section>
  );
};

export default amount;
