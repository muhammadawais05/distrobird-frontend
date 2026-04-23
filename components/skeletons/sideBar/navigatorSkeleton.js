import Skeleton from "react-loading-skeleton";
import sideBarSkeletonStyle from "../../css/side-bar-skeleton";

const NavigatorSkeleton = () => {
  return (
    <>
      <figure className="company-logo">
        <Skeleton width={35} height={35} />
      </figure>
      <style jsx>{sideBarSkeletonStyle}</style>
    </>
  );
};

export default NavigatorSkeleton;
