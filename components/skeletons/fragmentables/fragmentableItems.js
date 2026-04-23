import LineSkeleton from "../common/line";

const FragmentableItems = () => {
  return (
    <>
      {[0, 1].map((digit) => (
        <div className="channel-type-block" key={digit}>
          <div className="assigned-teammember-avatar-wrapper">
            <LineSkeleton width={60} height={30} />
          </div>
          <div className="channel-type-details-wrapper">
            <p className="channel-type-details single">
              <LineSkeleton width={80} height={15} />
            </p>
            <p className="assigned-teammember-info">
              <span className="info-text">
                <LineSkeleton width={30} height={10} />
              </span>
            </p>
          </div>
        </div>
      ))}
    </>
  );
};

export default FragmentableItems;
