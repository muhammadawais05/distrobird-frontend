import Skeleton from "react-loading-skeleton";

const profilePictureSkeleton = () => {
  return (
    <div className="user-avatar">
      <Skeleton circle width={25} height={25} />
    </div>
  );
};

export default profilePictureSkeleton;
