import Skeleton from "react-loading-skeleton";

const MemberTab = () => {
  return (
    <div className="table-row">
      <div className="table-cell">
        <Skeleton width={20} height={14} />
      </div>
      <div className="table-cell">
        <div className="table-contact-group">
          <a className="table-contact-name">
            <Skeleton width={150} height={14} />
          </a>
        </div>
      </div>
      <div className="table-cell">
        <Skeleton width={150} height={14} />
      </div>
      <div className="table-cell has-channel-icon">
        <div className="table-channel-icon" />
      </div>

      <div className="table-cell">
        <Skeleton width={150} height={14} />
      </div>

      <div className="table-cell has-channel-icon">
        <div className="table-channel-icon" />
      </div>

      <div className="table-cell">
        <Skeleton width={150} height={14} />
      </div>
      <div className="table-cell">
        <div className="table-label">
          <Skeleton width={50} height={14} />
        </div>
      </div>
    </div>
  );
};

export default MemberTab;
