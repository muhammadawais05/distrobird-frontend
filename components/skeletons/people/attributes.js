import LineSkeleton from "../common/line";

const Attributes = () => {
  return Array(3)
    .fill()
    .map((_, index) => (
      <div key={index} className="user-info-block">
        <div className="user-info-head">
          <LineSkeleton height={15} width={100} />
        </div>
        <div className="user-info-group">
          <div className="user-info">
            <LineSkeleton height={17} width={250} />
          </div>
        </div>
      </div>
    ));
};

export default Attributes;
