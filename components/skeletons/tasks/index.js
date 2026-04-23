import PropTypes from "prop-types";

import LineSkeleton from "../common/line";

const Component = ({ rows }) => {
  return (
    <div style={{ padding: "0rem 2.4rem" }}>
      {Array(rows)
        .fill()
        .map((_, index) => (
          <div className="task-card" key={`skeleton-${index}`}>
            <div className="task-card-header">
              <div className="task-owner-group">
                <div className="task-owner-avatar-group">
                  <LineSkeleton height={30} width={30} />
                </div>
                <div className="task-details">
                  <div className="task-owner-name-group">
                    <p className="task-owner-name">
                      <LineSkeleton height={20} width={90} />
                    </p>
                  </div>
                  <p className="task-due">
                    <LineSkeleton height={15} width={200} />
                  </p>
                </div>
              </div>
              <div className="task-type">
                <LineSkeleton height={17} width={17} />
              </div>
            </div>

            <p className="task-desc">
              <LineSkeleton height={15} />
            </p>
            <div className="task-actions">
              <LineSkeleton height={35} width={100} />
              <div className="dropdown">
                <LineSkeleton height={18} width={70} />
              </div>
              <div className="task-priority-label">
                <LineSkeleton height={10} width={25} />
              </div>
            </div>
          </div>
        ))}
    </div>
  );
};

Component.defaultProps = {
  rows: 3
};

Component.propTypes = {
  rows: PropTypes.number
};

export default Component;
