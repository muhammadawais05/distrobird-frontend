import LineSkeleton from "../common/line";

const AvailabilitiesSkeleton = () => {
  return (
    <>
      <LineSkeleton height={1} width="100%" />
      <div className="settings-input-derived-list">
        <LineSkeleton height={18.75} width={100} />
        <br />
        <br />
        <div className="settings-list-outer-wrapper">
          <div className="settings-time-list">
            <div className="settings-time-list-item">
              <LineSkeleton height={18} width={40} />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <LineSkeleton height={15.5} width={112.85} />
            </div>
            <div className="settings-time-list-item">
              <LineSkeleton height={18} width={40} />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              <LineSkeleton height={15.5} width={112.85} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AvailabilitiesSkeleton;
