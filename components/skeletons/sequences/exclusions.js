import LineSkeleton from "../common/line";

const Exclusions = () => {
  return (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((digit) => (
        <div key={digit} className="settings-block">
          <div className="settings-block-header">
            <div className="header-text is-flex">
              <div className="toggle-block">
                <section className="toggle" />
                <div className="toggle-text" />
              </div>
              <p className="exclusions-head-text">
                <span className="exclusions-count">
                  <LineSkeleton width={200} height={15} />
                </span>
              </p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default Exclusions;
