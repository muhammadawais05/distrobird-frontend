import LineSkeleton from "../common/line";

const DataValidation = () => {
  return (
    <>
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
    </>
  );
};

export default DataValidation;
