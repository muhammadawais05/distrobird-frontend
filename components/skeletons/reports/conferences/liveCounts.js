import LineSkeleton from "../../common/line";

const LiveCountsSkeleton = () => {
  return (
    <>
      {[0, 1].map((parentIndex) => (
        <div className="report-block has-6" key={`count-skeleton-${parentIndex}`}>
          {[0, 1, 2, 3, 4, 5].map((childIndex) => (
            <div key={`count-skeleton-${childIndex}`} className="level-item has-text-centered">
              <h3 className="data-head">
                <LineSkeleton width={40} height={40} />
              </h3>
              <p className="data-text">
                <LineSkeleton width={80} height={12} />
              </p>
            </div>
          ))}
        </div>
      ))}
    </>
  );
};

LiveCountsSkeleton.propTypes = {};

export default LiveCountsSkeleton;
