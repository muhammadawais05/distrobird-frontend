import Skeleton from "react-loading-skeleton";

const Email = () => {
  return (
    <>
      <Skeleton width="12%" height={12} />
      <div>
        <Skeleton width="40%" height={12} />
      </div>
      <div>
        <Skeleton width="50%" height={12} />
      </div>
      <div>
        <Skeleton width="50%" height={12} />
      </div>
      <div>
        <Skeleton width="50%" height={12} />
      </div>
      <div>
        <Skeleton width="100%" height={12} />
      </div>
      <div>
        <Skeleton width="100%" height={12} />
      </div>
    </>
  );
};

export default Email;
