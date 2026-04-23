import Skeleton from "react-loading-skeleton";

const regularSideBarBoxSkeleton = () => {
  return (
    <>
      <div className="sub-sidebar-section">
        <ul className="sub-sidebar-menu">
          {Array(4)
            .fill()
            .map((item, index) => (
              <li key={`skeleton-${index}`} className="sidebar-menu-item">
                <a>
                  <span className="link-text">
                    <Skeleton height={14} />
                  </span>
                </a>
              </li>
            ))}
        </ul>
      </div>
    </>
  );
};

export default regularSideBarBoxSkeleton;
