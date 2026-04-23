import Skeleton from "react-loading-skeleton";
import sideBarSkeletonStyle from "../../css/side-bar-skeleton";

const currentWorkSpaceSkeleton = () => {
  return (
    <>
      <figure className="org-switcher">
        <Skeleton width={40} height={40} />
      </figure>
      <style jsx>{sideBarSkeletonStyle}</style>
    </>
  );
};

export default currentWorkSpaceSkeleton;
