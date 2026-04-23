import Skeleton from "react-loading-skeleton";

const items = () => {
  return (
    <div className="input-sub-group">
      {Array(2)
        .fill()
        .map((field, idx) => (
          <div key={`skeleton-${idx}`} className="item-input-block">
            <div className="select-option unset-height">
              <Skeleton height={34} />
            </div>
            <div className="for-quantity">
              <Skeleton height={34} />
            </div>
            <div className="for-amount">
              <Skeleton height={34} />
            </div>
            <div className="delete-entry unset-filter">
              <Skeleton circle width={20} height={20} />
            </div>
          </div>
        ))}
    </div>
  );
};

export default items;
