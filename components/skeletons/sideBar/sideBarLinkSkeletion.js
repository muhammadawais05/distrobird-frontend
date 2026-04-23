import Skeleton from "react-loading-skeleton";

const sideBarLinkSkeletion = () => {
  return (
    <a>
      <span className="link-text">
        <Skeleton height={14} width={120} />
      </span>
    </a>
  );
};

export default sideBarLinkSkeletion;
