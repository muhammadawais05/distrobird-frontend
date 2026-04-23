import LineSkeleton from "../common/line";

const DataValidation = () => {
  return (
    <>
      <div className="settings-misc-toggle-container">
        <div className="settings-misc-toggle-left-content adjusted">
          <div className="settings-rand-toggle-wrapper">
            <LineSkeleton height={17} width={30} />
          </div>
          <label>
            <LineSkeleton height={15} width={150} />
          </label>
        </div>
      </div>
      <div className="settings-misc-toggle-container">
        <div className="settings-misc-toggle-left-content adjusted">
          <div className="settings-rand-toggle-wrapper">
            <LineSkeleton height={17} width={30} />
          </div>
          <label>
            <LineSkeleton height={15} width={150} />
          </label>
        </div>
      </div>
    </>
  );
};

export default DataValidation;
