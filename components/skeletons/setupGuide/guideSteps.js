import Skeleton from "react-loading-skeleton";

const GuideSteps = () => {
  return (
    <div className="guide-steps-container">
      {[0, 1, 2, 3, 4, 5].map(idx => {
        return (
          <div key={`skeleton-${idx}`} className="guide-step-block">
            <div className="step-details">
              <div className="step-title">
                <Skeleton height={14} width={300} />
              </div>
              <div className="step-trial-reward">
                <Skeleton height={14} width={30} />
              </div>
            </div>
            <div className="step-right-section">
              <div className="step-completed-indicator">
                <div className="step-completed-label">
                  <Skeleton height={14} width={30} />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default GuideSteps;
