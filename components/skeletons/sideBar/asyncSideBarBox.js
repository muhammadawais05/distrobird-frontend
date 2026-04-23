import Skeleton from "react-loading-skeleton";

const sideBarLinkSkeletion = () => {
  return (
    <>
      {Array(4)
        .fill()
        .map((item, index) => (
          <li key={`skeleton-${index}`} className="sidebar-menu-item">
            <span className="link-text">
              <Skeleton height={14} width={120} />
            </span>
          </li>
        ))}
    </>
  );
};

export default sideBarLinkSkeletion;
