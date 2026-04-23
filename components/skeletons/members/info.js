import LineSkeleton from "../common/line";

const memberInfo = () => {
  return (
    <form>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">
            <LineSkeleton width={170} height={15} />
          </span>
        </label>
        <LineSkeleton height={37} />
      </div>
      <div className="settings-dual-input-group">
        <div className="input-group">
          <label className="input-label">
            <span className="label-text">
              <LineSkeleton width={170} height={15} />
            </span>
          </label>
          <LineSkeleton height={37} />
        </div>
        <div className="input-group">
          <label className="input-label">
            <span className="label-text">
              <LineSkeleton width={170} height={15} />
            </span>
          </label>
          <LineSkeleton height={37} />
        </div>
      </div>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">
            <LineSkeleton width={170} height={15} />
          </span>
        </label>
        <LineSkeleton height={37} />
      </div>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">
            <LineSkeleton width={170} height={15} />
          </span>
        </label>
        <LineSkeleton height={37} />
      </div>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">
            <LineSkeleton width={170} height={15} />
          </span>
        </label>
        <LineSkeleton height={250} />
      </div>
      <div className="input-group">
        <LineSkeleton height={200} />
      </div>
      <div className="settings-dual-input-group">
        <div className="input-group">
          <LineSkeleton height={40} />
        </div>
        <div className="input-group">
          <LineSkeleton height={40} />
        </div>
      </div>
    </form>
  );
};

export default memberInfo;
