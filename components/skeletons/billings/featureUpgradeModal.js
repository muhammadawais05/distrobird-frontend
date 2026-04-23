import LineSkeleton from "../common/line";

const FeatureUpgradeModal = () => {
  return (
    <>
      <div className="relay-modal-body form-body">
        <div className="relay-pricing-container">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="relay-pricing-item">
              <div className="relay-pricing-sticky-header">
                <div className="relay-pricing-item-label">
                  <LineSkeleton height={15} width={90} />
                </div>
                <div className="relay-pricing-info">
                  <h2 className="relay-pricing-value">
                    <LineSkeleton height={40} width={160} />
                  </h2>
                  <small className="relay-pricing-value-disc">
                    <LineSkeleton height={12} width={200} />
                  </small>
                </div>
                <div className="relay-pricing-main-disc">
                  <LineSkeleton height={12} width="100%" />
                  <LineSkeleton height={12} width="50%" />
                </div>
                <div>
                  <span className="billing-item-info">
                    <LineSkeleton height={10} width={120} />
                  </span>
                  <div className="c-progress-bar">
                    <div
                      style={{ width: "0%" }}
                      className="c-progress-bar-meter"
                    />
                  </div>
                </div>
              </div>
              <div className="relay-pricing-body collapsed">
                <div className="relay-view-link">
                  <LineSkeleton height={15} width={70} />
                </div>
                <ul className="relay-pricing-list">
                  {[0, 1, 2, 3, 4, 5, 6].map((innerIdx) => (
                    <li key={innerIdx}>
                      <LineSkeleton height={15} width={15} />
                      &nbsp;
                      <LineSkeleton height={15} width={160} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
      <footer className="relay-modal-footer">
        <LineSkeleton height={38} width={75} />
        &nbsp; &nbsp; &nbsp;
        <LineSkeleton height={38} width={75} />
      </footer>
    </>
  );
};

export default FeatureUpgradeModal;
