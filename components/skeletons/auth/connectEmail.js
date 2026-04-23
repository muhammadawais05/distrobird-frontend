import Skeleton from "react-loading-skeleton";

const ConnectEmail = () => {
  return (
    <div className="onboarding-content-wrapper">
      <div className="onboarding-content-form-card">
        <h3 className="no-sub">
          <Skeleton width={450} height={40} />
        </h3>

        <form>
          <div className="onboarding-input-group">
            <Skeleton width={450} height={30} />
          </div>
          <div className="onboarding-submit-container">
            <button type="submit" className="button is-dark is-rounded">
              <Skeleton height={30} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ConnectEmail;
