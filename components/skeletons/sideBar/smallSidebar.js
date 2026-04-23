import Skeleton from "react-loading-skeleton";

const smallSidebar = () => {
  return (
    <>
      <div className="sm-sidebar">
        <div className="company-logo">
          <Skeleton height={60} />
        </div>
        <div className="org-switcher">
          <Skeleton height={60} />
        </div>
        <div className="for-add-org nav-icon">
          <Skeleton height={60} />
        </div>
        <div className="fsm-sidebar-bottom">
          <div className="nav-icon">
            <Skeleton height={60} />
          </div>
          <div className="nav-icon">
            <Skeleton height={60} />
          </div>
          <div className="nav-icon">
            <Skeleton height={60} />
          </div>
        </div>
      </div>
    </>
  );
};

export default smallSidebar;
