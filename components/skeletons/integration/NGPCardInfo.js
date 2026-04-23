import Skeleton from "react-loading-skeleton";

const NGPCardInfo = () => {
  return (
    <>
      <h6 className="integration-name">
        <Skeleton width={80} height={10} />
      </h6>
      <p className="integration-category">
        <Skeleton width={110} height={10} />
      </p>
    </>
  );
};

export default NGPCardInfo;
