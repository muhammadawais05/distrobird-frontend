import Skeleton from "react-loading-skeleton";

const companyHeaderSideBarComponent = () => {
  return (
    <div
      className="dropdown-trigger"
      aria-haspopup="true"
      aria-controls="dropdown-menu"
    >
      <Skeleton width={150} height={14} />
    </div>
  );
};

export default companyHeaderSideBarComponent;
