import LineSkeleton from "../common/line";

const SequenceStatsSkeleton = () => {
  return (
    <div className="stats-wrapper inline">
      {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
        <div key={`audience-stat-skeleton-${idx}`} className="stats-group">
          <h6 className="stats-head">
            <LineSkeleton width={70} height={40} />
          </h6>
          <p className="stats-text">
            <LineSkeleton width={80} height={12} />
          </p>
          <p className="stats-subtext">
            <LineSkeleton width={30} height={12} />
          </p>
        </div>
      ))}
    </div>
  );
};

SequenceStatsSkeleton.propTypes = {};

export default SequenceStatsSkeleton;
