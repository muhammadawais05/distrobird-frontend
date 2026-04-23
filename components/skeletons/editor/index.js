import LineSkeleton from "../common/line";

const Component = () => {
  return (
    <>
      <div className="level-left">
        <div className="level-item">
          <div className="dropdown is-up">
            <div className="options-icon-wrapper qtip tip-top dropdown-trigger">
              <LineSkeleton height={20} width={20} />
            </div>
          </div>
        </div>
        <div className="level-item">
          <div className="dropdown is-up">
            <div className="options-icon-wrapper qtip tip-top dropdown-trigger">
              <LineSkeleton height={20} width={20} />
            </div>
          </div>
        </div>
        <div className="level-item options-icon-wrapper qtip tip-top">
          <LineSkeleton height={20} width={20} />
        </div>
        <div className="level-item options-icon-wrapper qtip tip-top">
          <LineSkeleton height={20} width={20} />
        </div>
      </div>
      <div className="level-right">
        <div className="level-item">
          <div className="dropdown is-up">
            <LineSkeleton height={20} width={50} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Component;
