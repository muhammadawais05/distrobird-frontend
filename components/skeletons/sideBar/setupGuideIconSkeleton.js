import Skeleton from "react-loading-skeleton";

const SetupGuideIconSkeleton = () => {
  return (
    <a className="nav-icon qtip tip-right">
      <Skeleton circle width={25} height={25} />
    </a>
  );
};

SetupGuideIconSkeleton.propTypes = {};

export default SetupGuideIconSkeleton;
