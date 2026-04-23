import Skeleton from "react-loading-skeleton";

// TODO is it only expression builder that needs this?
const loadingLineSkeleton = () => {
  return (
    <div className="expression-builder">
      <Skeleton width={110} height={30} />
    </div>
  );
};

export default loadingLineSkeleton;
