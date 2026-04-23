import Skeleton from "react-loading-skeleton";
import sideBarSkeletonStyle from "../../css/side-bar-skeleton";

const brandSkeleton = () => {
  return (
    <>
      <figure className="company-logo">
        <Skeleton width={40} height={40} />
      </figure>
      <style jsx>{sideBarSkeletonStyle}</style>
    </>
  );
};

export default brandSkeleton;
