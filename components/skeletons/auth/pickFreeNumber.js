import Skeleton from "react-loading-skeleton";

const PickFreeNumber = () => {
  return (
    <div className="onboarding-content-wrapper">
      <div className="onboarding-content-form-card">
        <h3>
          <Skeleton width={300} height={40} />
        </h3>
        <p className="onboarding-content-form-sub">
          <Skeleton height={18} />
        </p>
        <div className="onboarding-number-wrapper">
          <Skeleton width={250} height={20} />
        </div>
        <br />
        <Skeleton height={35} />
        <p className="onboarding-foot-text">
          <Skeleton width={250} height={20} />
        </p>
      </div>
    </div>
  );
};

export default PickFreeNumber;
