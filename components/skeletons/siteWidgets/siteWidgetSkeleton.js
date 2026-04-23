import Skeleton from "react-loading-skeleton";

const SiteWidgetSkeleton = () => {
  return (
    <>
      {Array(3)
        .fill()
        .map((item, index) => (
          <div key={`skeleton-${index}`} className="table-row">
            <div className="table-cell">
              <Skeleton width={20} height={10} />
            </div>
            <div className="table-cell">
              <Skeleton width={60} height={10} />
            </div>
            <div className="table-cell">
              <Skeleton width={60} height={10} />
            </div>
            <div className="table-cell">
              <Skeleton width={60} height={10} />
            </div>
            <div className="table-cell">
              <Skeleton width={60} height={10} />
            </div>
            <div className="table-cell">
              <Skeleton width={60} height={10} />
            </div>
            <div className="table-cell">
              <Skeleton width={60} height={10} />
            </div>
            <div className="table-cell">
              <Skeleton width={60} height={10} />
            </div>
            <div className="table-cell">
              <div className="table-cell-item">
                <div className="table-button" aria-haspopup="true">
                  <Skeleton width={20} height={10} />
                </div>
                &nbsp;&nbsp;
                <div className="table-button" aria-haspopup="true">
                  <Skeleton width={20} height={10} />
                </div>
              </div>
            </div>
          </div>
        ))}
    </>
  );
};

export default SiteWidgetSkeleton;
