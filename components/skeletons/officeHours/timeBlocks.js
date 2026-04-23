import LineSkeleton from "../common/line";

const TimeBlocks = () => {
  return (
    <>
      <div className="settings-dual-input-group">
        <div className="input-group">
          <LineSkeleton height={40} width="100%" />
        </div>
        <div className="input-group">
          <LineSkeleton height={40} width="100%" />
        </div>
      </div>
      <div className="input-group">
        <div className="input-sub-group">
          <label className="input-label">
            <LineSkeleton height={18} width={87} />
          </label>
          <div className="office-hours-block">
            <div className="checkbox-select-group">
              <LineSkeleton height={40} width={97} />
              <LineSkeleton height={40} width={97} />
              <LineSkeleton height={40} width={97} />
              <LineSkeleton height={40} width={97} />
              <LineSkeleton height={40} width={97} />
              <LineSkeleton height={40} width={97} />
              <LineSkeleton height={40} width={97} />
            </div>
            <div>
              <div className="custom-date-block">
                <div className="settings-dual-input-group">
                  <div className="static-input-group">
                    <LineSkeleton height={40} width={227} />
                  </div>
                  <div className="static-input-group">
                    <LineSkeleton height={40} width={227} />
                  </div>
                </div>
              </div>
              <LineSkeleton height={19.5} width={300} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TimeBlocks;
