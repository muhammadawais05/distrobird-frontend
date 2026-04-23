import Skeleton from "react-loading-skeleton";

const NewWorkspace = () => {
  return (
    <div className="onboarding-content-wrapper">
      <div className="onboarding-content-form-card">
        <h3 className="no-sub">
          <Skeleton height={50} />
        </h3>

        <form>
          <div className="onboarding-input-group">
            <Skeleton height={50} />
          </div>
          <div className="onboarding-input-group">
            <Skeleton height={50} />
          </div>

          <div className="onboarding-input-grouped">
            <div className="onboarding-half-input-wrapper">
              <Skeleton height={50} />
            </div>
            <div className="onboarding-half-input-wrapper">
              <Skeleton height={50} />
            </div>
          </div>
          <div className="onboarding-input-group">
            <Skeleton height={50} />
          </div>

          <div className="onboarding-input-group">
            <Skeleton height={50} />
          </div>
          <a className="button is-dark is-rounded">
            <Skeleton height={50} />
          </a>
        </form>
      </div>
    </div>
  );
};

export default NewWorkspace;
